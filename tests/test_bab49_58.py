"""Kontrak inventaris, validasi sumber, dan soal orisinal Paket 11–20."""
import csv
import json
import unittest
from fractions import Fraction
from pathlib import Path

CONTENT = Path(__file__).resolve().parents[1] / 'content'


def rows(folder, name):
    with (folder / name).open(encoding='utf-8') as file:
        return list(csv.DictReader(file))


class Arsip49Test(unittest.TestCase):
    def test_nomor_tampilan_unik(self):
        numbers = {}
        for path in CONTENT.glob('bab-*/paket.json'):
            package = json.loads(path.read_text())
            bab = package['bab']
            old_number = bab - 58 if 59 <= bab <= 68 else None
            number = package.get('nomor_paket', old_number)
            self.assertIsInstance(number, int, path)
            self.assertGreater(number, 0, path)
            self.assertNotIn(number, numbers, path)
            numbers[number] = bab
        self.assertEqual([numbers[i] for i in range(1, 21)],
                         [*range(59, 69), *range(49, 59)])

    def test_paket_dan_sumber(self):
        questions = set()
        for bab in range(49, 59):
            with self.subTest(bab=bab):
                folder = CONTENT / f'bab-{bab}'
                inventory = rows(folder, 'inventaris.csv')
                reviews = rows(folder, 'validasi-sumber.csv')
                scores = rows(folder, 'bobot-tkp.csv')
                package = json.loads((folder / 'paket.json').read_text())
                self.assertEqual(package['nomor_paket'], bab - 38)
                self.assertEqual(package['bab'], bab)
                ids = [f'b{bab}-{n:03}' for n in range(1, 111)]
                for data in (inventory, reviews, package['latihan']):
                    self.assertEqual([item['id'] for item in data], ids)
                self.assertEqual([item['id'] for item in scores], ids[65:])
                for source, review, item in zip(inventory, reviews, package['latihan']):
                    self.assertTrue(1 <= int(source['halaman_soal']) <= int(source['halaman_kunci']) <= 286)
                    self.assertIn(source['kunci_sumber'], list('ABCDE'))
                    self.assertEqual(source['kunci_sumber'], review['kunci_sumber'])
                    self.assertTrue(all(review[field].strip() for field in ('hasil_telaah', 'status_sumber', 'catatan')))
                    self.assertNotIn(item['soal'], questions, item['id'])
                    questions.add(item['soal'])
                    if item['topik_id'] == 'tiu.peluang':
                        values = {Fraction(option) for option in item['opsi']}
                        self.assertEqual(len(values), 5, item['id'])
                        self.assertTrue(all(0 <= value <= 1 for value in values))
                for source, score in zip(inventory[65:], scores):
                    self.assertEqual(score['halaman_kunci'], source['halaman_kunci'])
                    self.assertEqual(sorted(score[key] for key in 'ABCDE'), list('12345'))
                    self.assertEqual(score[source['kunci_sumber']], '5')
