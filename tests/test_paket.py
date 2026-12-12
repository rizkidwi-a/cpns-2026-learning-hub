"""Jalankan dari root: python -m unittest discover -s tests -p 'test_paket.py'."""
import csv
import json
import unittest
from pathlib import Path

CONTENT = Path(__file__).resolve().parents[1] / 'content'


class PaketTest(unittest.TestCase):
    def test_paket(self):
        katalog = json.loads((CONTENT / 'topik.json').read_text())
        paths = sorted(CONTENT.glob('bab-*/paket.json'))
        self.assertTrue(paths)
        for path in paths:
            with self.subTest(paket=path.parent.name):
                paket = json.loads(path.read_text())
                bab = paket['bab']
                self.assertEqual(path.parent.name, f'bab-{bab}')
                with path.with_name('inventaris.csv').open() as f:
                    rows = list(csv.DictReader(f))
                self.assertEqual([int(r['nomor_sumber']) for r in rows], list(range(1, 111)))
                subjects = {}
                topics = {}
                for n, row in enumerate(rows, 1):
                    sub = 'twk' if n <= 30 else 'tiu' if n <= 65 else 'tkp'
                    self.assertEqual(row['id'], f'b{bab}-{n:03}')
                    self.assertEqual(row['subtes'].lower(), sub)
                    self.assertGreaterEqual(int(row['halaman_kunci']), int(row['halaman_soal']))
                    subjects[row['id']] = sub
                    topics[row['id']] = row['topik_id']
                    self.assertEqual(katalog[row['topik_id']]['subtes'], sub)
                ids = set()
                self.assertTrue(paket['latihan'])
                for soal in paket['latihan']:
                    sid = soal['id']
                    self.assertNotIn(sid, ids)
                    ids.add(sid)
                    self.assertEqual(soal['topik_id'], topics[sid])
                    self.assertEqual(subjects[sid], soal['subtest'])
                    if soal['subtest'] == 'tkp':
                        alasan = soal['alasan_opsi']
                        self.assertEqual(len(alasan), 5, sid)
                        self.assertEqual(len({s.strip() for s in alasan if s.strip()}), 5, sid)
                    self.assertEqual(len(set(soal['opsi'])), 5)
                    self.assertEqual(len(soal['opsi']), 5)
                    self.assertTrue(all(s.strip() for s in [*soal['opsi'], soal['materi'], soal['ringkas'], soal['soal'], soal['alasan']]))
                    self.assertEqual(sorted(soal['bobot']), [1, 2, 3, 4, 5] if subjects[sid] == 'tkp' else [0, 0, 0, 0, 5])
