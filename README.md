# SiapCPNS 2026

SiapCPNS membantu kamu belajar mandiri untuk Seleksi Kompetensi Dasar (SKD) CPNS 2026. Kamu bisa mempelajari materi TWK, TIU, dan TKP, berlatih dengan 2.200 soal dalam 20 paket, serta mencoba simulasi CAT selama 100 menit.

Proyek ini dibuat dengan pendekatan *vibe coding* (pemrograman berbantuan AI) sebagai sarana belajar dan bereksperimen. **Kami tidak menganjurkan komersialisasi aplikasi maupun materi di dalamnya.**

SiapCPNS bukan aplikasi resmi BKN.

## Versi GitHub Pages

[Buka SiapCPNS](https://rizkidwi-a.github.io/cpns-2026-learning-hub/) · [Materi](https://rizkidwi-a.github.io/cpns-2026-learning-hub/#/materi) · [Latihan](https://rizkidwi-a.github.io/cpns-2026-learning-hub/#/latihan) · [Tryout](https://rizkidwi-a.github.io/cpns-2026-learning-hub/#/tryout)

Versi ini tidak memerlukan akun atau server aplikasi. Skor dan jawaban 50 tryout terakhir disimpan di browser perangkat ini, tidak disinkronkan ke perangkat lain, dan ikut terhapus jika data situs dibersihkan. Pada perangkat bersama, pengguna profil browser yang sama dapat membacanya.

Cabang `github-pages` memuat versi statis. Setiap push ke cabang ini menjalankan pemeriksaan dan build di GitHub Actions, lalu menerbitkan hanya isi `src/frontend/dist`. Cabang `main` tetap untuk versi Caffeine.

### Menjalankan secara lokal

Gunakan Node.js 26.13.0, pnpm 10.26.1 dan Python 3. Dari direktori utama proyek:

```sh
pnpm install --frozen-lockfile
python3 scripts/ekspor_materi.py --check
pnpm --dir src/frontend build
pnpm --dir src/frontend preview
```

Buka jalur `/cpns-2026-learning-hub/` pada alamat yang ditampilkan Vite. Rute setelah `#` bisa dibuka langsung tanpa konfigurasi server. Jika sumber materi Motoko berubah, jalankan `python3 scripts/ekspor_materi.py` untuk memperbarui 11 topik dan 50 lembar di `src/frontend/src/data/`.
