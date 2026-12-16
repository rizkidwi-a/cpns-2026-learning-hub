#!/usr/bin/env python3
"""Ekspor literal materi Motoko ke JSON lokal tanpa membaca paket soal."""

import argparse
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src/backend/lib"
OUTPUT = ROOT / "src/frontend/src/data"
SHEETS = (
    ("cheatsheet-twk-a.mo", 1, 13, "twk"),
    ("cheatsheet-twk-b.mo", 14, 25, "twk"),
    ("cheatsheet-tiu.mo", 26, 36, "tiu"),
    ("cheatsheet-tkp.mo", 37, 50, "tkp"),
)

# Hanya sintaks literal yang dipakai oleh sumber ini. Sintaks lain harus gagal,
# bukan dilewati. Escape Text yang dipakai kompatibel dengan dekoder JSON.
TRIVIA = re.compile(r"(?:\s+|//[^\n]*)*")
TOKEN = re.compile(r'"(?:[^"\\\x00-\x1f]|\\["\\nrt])*"|[A-Za-z_]\w*|[0-9]+|[\[\]{}=;,?#()]')


class Literals:
    def __init__(self, path, function, result_type):
        self.path = path
        self.source = path.read_text(encoding="utf-8")
        declaration = re.search(
            rf"^\s*public func {function}\(\)\s*:\s*\[Types\.{result_type}\]\s*\{{",
            self.source,
            re.MULTILINE,
        )
        if declaration is None:
            raise ValueError(f"{path.name}: fungsi {function} tidak ditemukan")
        self.pos = declaration.end()
        self.advance()

    def fail(self, message):
        line = self.source.count("\n", 0, self.pos) + 1
        raise ValueError(f"{self.path.name}:{line}: {message}")

    def advance(self):
        self.pos = TRIVIA.match(self.source, self.pos).end()
        self.match = TOKEN.match(self.source, self.pos)
        self.token = self.match.group() if self.match else None

    def take(self):
        token = self.token
        if self.match is None:
            self.fail("literal tidak dikenali atau sumber berakhir")
        self.pos = self.match.end()
        self.advance()
        return token

    def expect(self, token):
        if self.token != token:
            self.fail(f"mengharapkan {token!r}, mendapat {self.token!r}")
        self.take()

    def value(self):
        token = self.token
        if token == "[":
            return self.sequence("[", "]", ",", self.value)
        if token == "{":
            record = {}

            def field():
                name = self.token
                if name is None or not re.fullmatch(r"[A-Za-z_]\w*", name):
                    self.fail("nama field tidak valid")
                if name in record:
                    self.fail(f"field duplikat: {name}")
                self.take()
                self.expect("=")
                record[name] = self.value()

            self.sequence("{", "}", ";", field)
            return record
        if token == "#":
            self.take()
            tag = self.take()
            if self.token != "(":
                return tag
            self.take()
            payload = self.value()
            self.expect(")")
            return {"__kind__": tag, tag: payload}
        if token == "?":
            self.take()
            if not (self.token or "").startswith('"'):
                self.fail("opsi harus berisi Text")
            return self.value()
        if token == "null":
            self.take()
            return None
        if token and token.startswith('"'):
            return json.loads(self.take())
        if token and token.isascii() and token.isdecimal():
            return int(self.take())
        self.fail(f"nilai tidak didukung: {token!r}")

    def sequence(self, opener, closer, separator, item):
        self.expect(opener)
        items = []
        while self.token != closer:
            items.append(item())
            if self.token == closer:
                break
            self.expect(separator)
        self.expect(closer)
        return items

    def read_array(self):
        data = self.sequence("[", "]", ",", self.value)
        self.expect(";")
        self.expect("}")
        self.expect(";")
        return data


def require(condition, context):
    if not condition:
        raise ValueError(f"Data tidak lengkap atau tidak valid: {context}")


def fields(value, names, context):
    require(isinstance(value, dict) and value.keys() == set(names.split()), context)


def text(value):
    return isinstance(value, str) and bool(value.strip())


def nonempty_list(value):
    return isinstance(value, list) and bool(value)


def read_topics():
    topics = Literals(SOURCE / "seed.mo", "topics", "Topic").read_array()
    sections = ("twk",) * 4 + ("tiu",) * 3 + ("tkp",) * 4
    require(len(topics) == len(sections), "jumlah topik (11)")
    for number, (topic, subtest) in enumerate(zip(topics, sections), 1):
        context = f"topik {number}"
        fields(topic, "id subtest title summary body tips", context)
        require(topic["id"] == number and topic["subtest"] == subtest, context)
        for name in ("title", "summary", "body"):
            require(text(topic[name]), f"{context}.{name}")
        tips = topic["tips"]
        require(nonempty_list(tips) and all(map(text, tips)), f"{context}.tips")
    return topics


def check_block(block, context):
    tag = block.get("__kind__") if isinstance(block, dict) else None
    require(tag in ("paragraph", "bullets", "table"), context)
    fields(block, f"__kind__ {tag}", context)
    value = block[tag]
    if tag == "paragraph":
        require(text(value), context)
    elif tag == "bullets":
        require(nonempty_list(value) and all(map(text, value)), context)
    else:
        fields(value, "headers rows", context)
        headers, rows = value["headers"], value["rows"]
        require(nonempty_list(headers) and all(map(text, headers)), f"{context}.headers")
        require(nonempty_list(rows), f"{context}.rows")
        for row in rows:
            require(
                isinstance(row, list) and len(row) == len(headers)
                and all(isinstance(cell, str) for cell in row),
                f"{context}.rows",
            )


def read_sheets():
    sheets = []
    for filename, first, last, section in SHEETS:
        data = Literals(SOURCE / filename, "lembar", "Lembar").read_array()
        require(len(data) == last - first + 1, f"{filename}: jumlah lembar")
        for number, sheet in enumerate(data, first):
            context = f"lembar {number}"
            fields(sheet, "number section bab title cues notes summary", context)
            expected_section = "kompilasi" if number >= 47 else section
            require(sheet["number"] == number and sheet["section"] == expected_section, context)
            require(sheet["bab"] is None if number == 1 else text(sheet["bab"]), f"{context}.bab")
            for name in ("title", "summary"):
                require(text(sheet[name]), f"{context}.{name}")
            for name in ("cues", "notes"):
                require(nonempty_list(sheet[name]), f"{context}.{name}")
            for cue in sheet["cues"]:
                fields(cue, "question answer", f"{context}.cues")
                require(all(map(text, cue.values())), f"{context}.cues")
            for note in sheet["notes"]:
                fields(note, "heading blocks", f"{context}.notes")
                require(text(note["heading"]) and nonempty_list(note["blocks"]), f"{context}.notes")
                for block in note["blocks"]:
                    check_block(block, f"{context}.notes.blocks")
        sheets.extend(data)
    require(len(sheets) == 50, "jumlah lembar (50)")
    return sheets


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verifikasi JSON tanpa menulis berkas")
    args = parser.parse_args()
    try:
        exports = {"topik.json": read_topics(), "lembar.json": read_sheets()}
        for name, records in exports.items():
            out = OUTPUT / name
            data = json.dumps(records, ensure_ascii=False, indent=2)
            canonical = (data + "\n").encode("utf-8")
            require(json.loads(canonical) == records, f"round-trip {name}")
            if args.check:
                if not out.is_file() or out.read_bytes() != canonical:
                    raise ValueError(f"{out.relative_to(ROOT)} tidak sesuai sumber; jalankan ulang generator")
            else:
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(canonical)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")
    print(f"{'Terverifikasi' if args.check else 'Diekspor'}: 11 topik dan 50 lembar.")


if __name__ == "__main__":
    sys.exit(main())
