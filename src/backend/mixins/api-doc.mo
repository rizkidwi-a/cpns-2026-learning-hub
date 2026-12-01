mixin () {
  public query func getApiDoc() : async Text {
    "# CPNS 2026 SKD Study Backend\n" #
    "\n" #
    "Backend for an Indonesian-language study app preparing for the CPNS 2026 SKD exam (subtests TWK, TIU, TKP). It serves static learning material, practice questions with answer keys, a tryout package without keys, scores tryouts, and stores each signed-in user's tryout results privately.\n" #
    "\n" #
    "## Authentication and identity\n" #
    "\n" #
    "- Content methods (`listTopics`, `getTopic`, `getPracticeQuestions`, `getTryoutPackage`, `listLembar`, `getLembar`) and `scoreTryout` accept any caller, including anonymous.\n" #
    "- `submitTryout` requires a signed (non-anonymous) caller. Anonymous callers trap with `Silakan masuk terlebih dahulu untuk menyimpan hasil tryout`.\n" #
    "- `listMyResults` and `getMyResult` return only the caller's own data; for an anonymous caller they return `[]` and `null` respectively (no trap).\n" #
    "- None of these methods require role registration. Authorization endpoints from the shared access-control component (e.g. `_initialize_access_control`) exist; the app frontend calls initialization at sign-in, and the first initializer becomes admin while later callers become users. No study or result method checks roles.\n" #
    "- The app frontend pins an Internet Identity derivation origin, published at `/.well-known/ii-derivation-origin` when available. An agent already holding the user's Internet Identity authorization derives the correct per-app principal against that origin (for example `icp identity link web <name> --app <host>`). A principal derived against a different origin is a different user and sees none of the user's saved results. Such a delegation acts with the user's full authority in this app until it expires.\n" #
    "\n" #
    "## Types and encoding\n" #
    "\n" #
    "- `Subtest` is a variant: `#twk` | `#tiu` | `#tkp`. `OptionKey` is `#a` | `#b` | `#c` | `#d` | `#e`.\n" #
    "- IDs (`TopicId`, `QuestionId`, `ResultId`) are `Nat`. Question ids: 1-30 TWK, 31-65 TIU, 66-110 TKP.\n" #
    "- `CheatsheetSection` is a variant: `#twk` (Lembar 1-25) | `#tiu` (26-36) | `#tkp` (37-46) | `#kompilasi` (47-50). Lembar numbers are `Nat` 1 to 50. `bab` is an optional label such as `TWK Bab 4`, or null.\n" #
    "- `Cue = { question; answer }`; `NoteSection = { heading; blocks : [NoteBlock] }`; `NoteBlock` is `#paragraph : Text` | `#bullets : [Text]` | `#table : { headers : [Text]; rows : [[Text]] }`. All text is Indonesian, copied from the source PDF.\n" #
    "- `createdAt` is `Int` nanoseconds since the Unix epoch (IC time at submission).\n" #
    "- Optional values are Candid `opt`: `chosen = null` means unanswered; `correctOption` is null for TKP; `weight` is set (1-5) only for TKP options.\n" #
    "\n" #
    "## Methods\n" #
    "\n" #
    "- `listTopics(subtest : ?Subtest) : [TopicSummary]` (query) - all topics when null, else topics of that subtest.\n" #
    "- `getTopic(id) : ?Topic` (query) - full material (body, tips); null if unknown.\n" #
    "- `getPracticeQuestions(subtest) : [Question]` (query) - full questions including `correctOption`, TKP weights and explanation. Intended for practice mode.\n" #
    "- `getTryoutPackage() : [TryoutQuestion]` (query) - all tryout questions without keys, weights or explanations.\n" #
    "- `scoreTryout(answers : [Answer]) : ScoreResult` (query) - scores without saving. `Answer = { questionId; chosen : ?OptionKey }`.\n" #
    "- `submitTryout(answers : [Answer]) : ResultId` (update) - scores on the backend and saves the result for the caller with a timestamp.\n" #
    "- `listMyResults() : [ResultSummary]` (query) - caller's results, newest first.\n" #
    "- `getMyResult(id) : ?ResultDetail` (query) - one of the caller's results with per-question review; null if missing or owned by someone else.\n" #
    "- `listLembar(section : ?CheatsheetSection) : [LembarSummary]` (query) - Cheatsheet SKD (50 Lembar, Cornell format) summaries `{ number; section; bab; title }` in ascending number order; all 50 when null, else only that section.\n" #
    "- `getLembar(number : Nat) : ?Lembar` (query) - one full sheet `{ number; section; bab; title; cues; notes; summary }`; null for a number outside 1-50.\n" #
    "- `schema()` / `execute(json)` - OQL data access. Entity `tryoutResult` (scalar result fields plus `questionCount`): controllers read all rows, signed-in callers read only their own rows.\n" #
    "- `getApiDoc()` (query) - this document.\n" #
    "\n" #
    "## Scoring rules\n" #
    "\n" #
    "- Every question of the tryout package is scored; answers for unknown ids are ignored and missing answers count as unanswered (0 points). Duplicate answers for one question: the first one is used.\n" #
    "- TWK and TIU: 5 points per correct answer, 0 otherwise. TKP: the chosen option's weight (1-5).\n" #
    "- Passing grades: TWK >= 65, TIU >= 80, TKP >= 166. `passed` is true only when all three pass. `total` is the sum.\n" #
    "\n" #
    "## Lifecycle, polling and retries\n" #
    "\n" #
    "- Content, including the cheatsheet, is static and compiled into the canister; it is not queryable through OQL and there is nothing to poll. Results change only when the same user calls `submitTryout`.\n" #
    "- `submitTryout` is NOT idempotent: each call creates a new result with a new id, even for identical answers. Do not blindly retry after an ambiguous failure; call `listMyResults` first to check whether the result was saved.\n" #
    "- Results cannot be edited or deleted through the API.\n" #
    "\n" #
    "## Gotchas\n" #
    "\n" #
    "- `getPracticeQuestions` exposes answer keys; use `getTryoutPackage` for an exam-like experience.\n" #
    "- Query results are not certified."
  };
};
