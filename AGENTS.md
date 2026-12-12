# Project Guidance

## Sesi ekstraksi paket SKD

Untuk melanjutkan ekstraksi Bab 59–68, baca `docs/serah-terima-ekstraksi.md` terlebih dahulu. Berkas itu mencatat titik lanjut, sumber PDF, keputusan konten/UI, dan pemeriksaan sebelum rilis.

## User Preferences

- Seluruh antarmuka berbahasa Indonesia
- Fokus persiapan CPNS 2026 (tes SKD: TWK, TIU, TKP)
- Isi cheatsheet disalin lengkap dan setia dari PDF, tidak diringkas

## Accepted Requirements

- Aplikasi tempat belajar untuk persiapan CPNS 2026
- Cheatsheet SKD (50 Lembar Format Cornell) ditambahkan sebagai materi tambahan di bagian Materi

## Verified Commands

- **typecheck**: `mops check --fix; pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `mops build; pnpm build`

## Learnings

- Seed in src/backend/lib/seed.mo has 11 topics and 110 questions (ids 1-30 TWK, 31-65 TIU, 66-110 TKP); TKP correctOption is the weight-5 option.
- Content mixin takes no state; main.mo includes ContentApi() with no arguments. Results owner filtering lives in lib/results.mo listForOwner/getForOwner.
- Signed-out tryout results go to /hasil via useLatestResultStore in lib/cpns.ts; signed-in results are saved and shown at /hasil/$resultId.
- Use isPending (not isLoading) for loading states while useActor creates the actor; several pages still use isLoading.
- Use chart-1/2/3 tokens for TWK/TIU/TKP subtest identity; the warning token doubles as the ragu-ragu state color.
- toEntityManual takes two type parameters <K, V> (M0045 if only one given).
- Cheatsheet SKD (50 Lembar) is static data in src/backend/lib/cheatsheet-twk-a.mo (1-13), cheatsheet-twk-b.mo (14-25), cheatsheet-tiu.mo (26-36), cheatsheet-tkp.mo (37-46 tkp, 47-50 kompilasi); lib/cheatsheet.mo joins them; mixins/cheatsheet-api.mo exposes listLembar/getLembar; main.mo includes CheatsheetApi() with no arguments.
- Lembar summaries are stored without the 'Inti Lembar NN:' label; LembarPage renders it. Some table cells contain newlines.
- Sheet route is /materi/lembar/$nomor (LembarPage + components/cheatsheet/LembarContent.tsx); /materi accepts search tab twk|tiu|tkp|hafalan; helpers live in src/frontend/src/lib/cheatsheet.ts; chart-4 is the Hafalan Kilat identity.
- useLembar(null) stays isPending, so check for an invalid number before isPending to show the not-found state.
