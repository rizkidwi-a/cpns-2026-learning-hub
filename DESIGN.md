# Design Brief

## Direction

Lembar Jawaban — a calm "official answer sheet" study desk: warm paper, ink-green, marigold highlighter.

## Tone

Refined utilitarian — focused and trustworthy like a real CAT room, never corporate navy or gamified.

## Differentiation

The CAT question grid as a visual motif: ink-green filled cells (terjawab), marigold cells (ragu-ragu), dot-grid paper texture.

## Color Palette

| Token      | OKLCH           | Role                                        |
| ---------- | --------------- | ------------------------------------------- |
| background | 0.975 0.008 85  | warm paper page                             |
| foreground | 0.2 0.025 170   | ink text                                    |
| card       | 0.995 0.003 85  | question/materi sheets                      |
| primary    | 0.42 0.085 168  | ink-green CTAs, answered cells, active nav  |
| accent     | 0.8 0.15 78     | marigold highlight, ragu-ragu (= warning)   |
| muted      | 0.945 0.01 85   | footer band, alternating sections           |
| success    | 0.55 0.13 150   | jawaban benar, status LULUS                 |
| destructive| 0.55 0.2 27     | jawaban salah, TIDAK LULUS, timer < 5 menit |
| chart-1/2/3| teal/slate/terracotta | TWK / TIU / TKP subtest identity      |
| chart-4    | 0.72 0.15 72    | Hafalan Kilat identity (deep marigold)      |

## Typography

- Display: Bricolage Grotesque — headings, hero, scores
- Body: Plus Jakarta Sans — paragraphs, soal text, UI labels
- Mono: JetBrains Mono — timer, question numbers, scores (`tabular`)
- Scale: hero `text-4xl md:text-6xl font-bold tracking-tight`, h2 `text-2xl md:text-4xl font-bold`, label `text-xs font-semibold tracking-widest uppercase`, body `text-base leading-relaxed` (soal `text-lg`)

## Elevation & Depth

Flat paper layers with 1px borders; `shadow-subtle` header, `shadow-card` cards, `shadow-elevated` only for dialogs/result sheet.

## Structural Zones

| Zone        | Background                 | Border   | Notes                                      |
| ----------- | -------------------------- | -------- | ------------------------------------------ |
| Header      | bg-card shadow-subtle      | border-b | sticky; logo + nav + Masuk button          |
| Hero        | bg-background bg-sheet-dots| —        | heading with `highlight-mark` on key word  |
| Content     | bg-background / bg-muted/40| —        | alternate sections; cards on bg-card       |
| Tryout bar  | bg-card                    | border-b | sticky timer (mono) + subtest + Selesai    |
| Lembar view | bg-background              | —        | max-w-5xl; Cornell sheet on bg-card; cue col bg-secondary/60 with 3px primary rule |
| Footer      | bg-muted/40                | border-t | compact, small muted text                  |

## Spacing & Rhythm

Sections `py-16 md:py-24`, card padding `p-5 md:p-6`, grid gaps `gap-4 md:gap-6`; tryout view is denser (`gap-2`).

## Component Patterns

- Buttons: rounded-md; primary ink-green solid, secondary outline on card, hover darkens via transition-smooth
- Cards: rounded-lg bg-card border shadow-card; subtest cards get a 3px top rule in chart-1/2/3
- Badges: rounded-full; TWK/TIU/TKP tinted with chart colors at /15 bg; LULUS success, TIDAK LULUS destructive
- Options A–E: full-width rows, letter in mono square; selected = primary border + bg-secondary
- CAT grid: `.cat-cell`, `.cat-cell-answered`, `.cat-cell-doubt`, `.cat-cell-current`
- Materi tabs: TWK/TIU/TKP/Hafalan Kilat; active tab underline in chart-1/2/3/4
- Lembar card: `.lembar-num` (mono, text-3xl, subtest chart color) + judul + bab label uppercase; 3px top rule in chart color
- Lembar page header: mono badge "LEMBAR NN", bab label uppercase tracking-widest, display h1 with `highlight-mark`
- Cornell: `.cornell-sheet` > `.cornell-cue` (pertanyaan `.cornell-cue-q` + jawaban `.cornell-cue-a`) + `.cornell-notes`
- Note sections: `.note-index` numbered ink-green circle beside h3
- Tables: `.lembar-table-wrap` (overflow-x-auto) > `table.lembar-table`; ink-green header, zebra rows
- Summary: `.inti-callout` marigold ruled-paper box, 6px left rule, title "Inti Lembar NN"

## Motion

- Entrance: `animate-fade-up` staggered 60ms on cards
- Hover: border/color shift 0.3s, no scale on study content
- Decorative: `animate-timer-pulse` only when timer under 5 minutes; `animate-pop-in` for feedback

## Constraints

- No gradients on backgrounds beyond `bg-gradient-subtle`; marigold used sparingly
- Question text always on bg-card, min 16px, high contrast
- Mobile: CAT grid in a bottom sheet/drawer, 5-column cells

## Signature Detail

Marigold highlighter stroke on key heading words echoing a student marking notes on paper.
