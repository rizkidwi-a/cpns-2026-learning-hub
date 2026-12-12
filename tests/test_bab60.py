"""Regresi konten Bab 60. Nilai yang diharapkan dihitung dari soal aplikasi, bukan PDF."""
import json
import unittest
from fractions import Fraction as F
from itertools import permutations
from pathlib import Path

CONTENT = Path(__file__).resolve().parents[1] / 'content'


class Bab60Test(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.questions = json.loads((CONTENT / 'bab-60/paket.json').read_text())['latihan']

    def expect(self, n, text):
        q = self.questions[n - 1]
        self.assertEqual([opt for opt, w in zip(q['opsi'], q['bobot']) if w == 5], [text], q['id'])

    def test_complete_and_distinct(self):
        self.assertEqual([q['id'] for q in self.questions], [f'b60-{n:03}' for n in range(1, 111)])
        stems = {q['soal'] for q in self.questions}
        self.assertEqual(len(stems), 110)
        other = json.loads((CONTENT / 'bab-59/paket.json').read_text())['latihan']
        self.assertTrue(stems.isdisjoint(q['soal'] for q in other))

    def test_numerical_keys(self):
        rupiah = lambda n: 'Rp' + f'{n:,}'.replace(',', '.')
        answers = {
            33: str(19 - 3*2), 34: f'{1/(F(1,12)+F(1,24))} menit',
            35: rupiah(320000*75*90//10000), 36: f'{63//(12+9)*9} km',
            40: str((25-3*4) + (3+3*5)), 41: f'X lebih banyak {(18+12)*2-18*3} berkas.',
            42: rupiah(360000*100//80), 43: '08.30',  # 07.30 + (40/2)/(60-40) jam
            47: str(22*3+1), 48: str(1-3*(F(1,10)+F(1,15))),
            49: rupiah((8*75000 + 40000)*125//100//8), 50: f'{72//(36//36 + 36//18)} km/jam',
            54: str(9+sum(range(3,12,2))), 55: 'Keduanya 2 jam.',  # 108/54 = 72/(90-54)
            56: f'A lebih murah {rupiah(200000*90*88//10000-(200000-42000))}.',
            57: '08.30',  # 10.15 - 54/36 jam - 15 menit
            61: str(31-3*2), 62: str(12*(F(60,40)+F(48,24))),
            63: rupiah(255000*100//85), 64: '3,6 km',  # 5*12*60/1000
        }
        for n, answer in answers.items():
            with self.subTest(n=n):
                self.expect(n, answer)

    def test_order_keys(self):
        valid32 = [p for p in permutations('KLMNP') if p[-1]=='N' and p.index('L')==p.index('K')+1 and p.index('P')<p.index('K') and p.index('M')>p.index('L')]
        self.assertEqual(len(valid32), 1)
        self.expect(32, valid32[0][2])
        valid39 = [p for p in permutations('ABCD') if p[0]=='C' and p.index('B')>p.index('C') and p.index('A')+1==p.index('D') and p[-1]!='D']
        self.assertEqual(len(valid39), 1)
        self.expect(39, valid39[0][-1])
        self.expect(46, str(sum(p[-1]=='S' and p.index('P')<p.index('R') for p in permutations('PQRS'))))
        valid53 = [p for p in permutations('ABCDE') if p[-1]=='E' and p[0]=='D' and p[3]!='C' and p.index('B')==p.index('A')+1]
        self.assertEqual(len(valid53), 1)
        self.expect(53, ['Senin','Selasa','Rabu','Kamis','Jumat'][valid53[0].index('A')])
        valid60 = [p for p in permutations('JKLM') if p[-1]=='M' and p.index('K')<p.index('L')]
        self.assertEqual(len(valid60), 3)
        self.assertEqual(sum(p.index('J')==p.index('L')+1 for p in valid60), 1)
        self.expect(60, 'J tepat di kanan L.')
