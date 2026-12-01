import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Answer {
    questionId: QuestionId;
    chosen?: OptionKey;
}
export interface Cell {
    value: Value;
    name: string;
}
export interface Cue {
    question: string;
    answer: string;
}
export type Error_ = {
    __kind__: "FrontendOriginsNotConfigured";
    FrontendOriginsNotConfigured: null;
} | {
    __kind__: "MixedSsoSources";
    MixedSsoSources: {
        otherKeys: Array<string>;
        ssoKeys: Array<string>;
    };
} | {
    __kind__: "Stale";
    Stale: {
        ageNs: bigint;
    };
} | {
    __kind__: "MalformedCandid";
    MalformedCandid: null;
} | {
    __kind__: "AmbiguousAttribute";
    AmbiguousAttribute: {
        field: string;
        sources: Array<string>;
    };
} | {
    __kind__: "NoAttributes";
    NoAttributes: null;
} | {
    __kind__: "UnknownNonce";
    UnknownNonce: null;
} | {
    __kind__: "UntrustedSsoSource";
    UntrustedSsoSource: {
        domain: string;
    };
} | {
    __kind__: "MissingField";
    MissingField: string;
} | {
    __kind__: "FrontendOriginMismatch";
    FrontendOriginMismatch: {
        got: string;
        expected: Array<string>;
    };
};
export interface Lembar {
    bab?: string;
    title: string;
    cues: Array<Cue>;
    section: CheatsheetSection;
    summary: string;
    notes: Array<NoteSection>;
    number: bigint;
}
export interface LembarSummary {
    bab?: string;
    title: string;
    section: CheatsheetSection;
    number: bigint;
}
export type NoteBlock = {
    __kind__: "table";
    table: NoteTable;
} | {
    __kind__: "bullets";
    bullets: Array<string>;
} | {
    __kind__: "paragraph";
    paragraph: string;
};
export interface NoteSection {
    heading: string;
    blocks: Array<NoteBlock>;
}
export interface NoteTable {
    rows: Array<Array<string>>;
    headers: Array<string>;
}
export interface Question {
    id: QuestionId;
    correctOption?: OptionKey;
    subtest: Subtest;
    explanation: string;
    text: string;
    options: Array<QuestionOption>;
}
export type QuestionId = bigint;
export interface QuestionOption {
    key: OptionKey;
    weight?: bigint;
    text: string;
}
export interface Result {
    hasMore: boolean;
    rows: Array<Array<Cell>>;
}
export interface ResultDetail {
    id: ResultId;
    review: Array<ReviewItem>;
    twkScore: bigint;
    total: bigint;
    tkpScore: bigint;
    tiuPassed: boolean;
    createdAt: Timestamp;
    twkPassed: boolean;
    tiuScore: bigint;
    tkpPassed: boolean;
    passed: boolean;
}
export type ResultId = bigint;
export interface ResultSummary {
    id: ResultId;
    twkScore: bigint;
    total: bigint;
    tkpScore: bigint;
    tiuPassed: boolean;
    createdAt: Timestamp;
    twkPassed: boolean;
    tiuScore: bigint;
    tkpPassed: boolean;
    passed: boolean;
}
export type Result__1 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export interface ReviewItem {
    correctOption?: OptionKey;
    subtest: Subtest;
    explanation: string;
    questionText: string;
    questionId: QuestionId;
    chosen?: OptionKey;
    options: Array<QuestionOption>;
    points: bigint;
}
export interface ScoreResult {
    review: Array<ReviewItem>;
    twkScore: bigint;
    total: bigint;
    tkpScore: bigint;
    tiuPassed: boolean;
    twkPassed: boolean;
    tiuScore: bigint;
    tkpPassed: boolean;
    passed: boolean;
}
export type Timestamp = bigint;
export interface Topic {
    id: TopicId;
    title: string;
    subtest: Subtest;
    body: string;
    tips: Array<string>;
    summary: string;
}
export type TopicId = bigint;
export interface TopicSummary {
    id: TopicId;
    title: string;
    subtest: Subtest;
    summary: string;
}
export interface TryoutOption {
    key: OptionKey;
    text: string;
}
export interface TryoutQuestion {
    id: QuestionId;
    subtest: Subtest;
    text: string;
    options: Array<TryoutOption>;
}
export type Value = {
    __kind__: "int";
    int: bigint;
} | {
    __kind__: "nat";
    nat: bigint;
} | {
    __kind__: "float";
    float: number;
} | {
    __kind__: "bool";
    bool: boolean;
} | {
    __kind__: "null";
    null: null;
} | {
    __kind__: "text";
    text: string;
};
export enum CheatsheetSection {
    tiu = "tiu",
    tkp = "tkp",
    twk = "twk",
    kompilasi = "kompilasi"
}
export enum OptionKey {
    a = "a",
    b = "b",
    c = "c",
    d = "d",
    e = "e"
}
export enum Subtest {
    tiu = "tiu",
    tkp = "tkp",
    twk = "twk"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    execute(qJson: string): Promise<Result>;
    getApiDoc(): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    getLembar(number_: bigint): Promise<Lembar | null>;
    getMyResult(id: ResultId): Promise<ResultDetail | null>;
    getPracticeQuestions(subtest: Subtest): Promise<Array<Question>>;
    getTopic(id: TopicId): Promise<Topic | null>;
    getTryoutPackage(): Promise<Array<TryoutQuestion>>;
    isCallerAdmin(): Promise<boolean>;
    listLembar(section: CheatsheetSection | null): Promise<Array<LembarSummary>>;
    listMyResults(): Promise<Array<ResultSummary>>;
    listTopics(subtest: Subtest | null): Promise<Array<TopicSummary>>;
    schema(): Promise<string>;
    scoreTryout(answers: Array<Answer>): Promise<ScoreResult>;
    submitTryout(answers: Array<Answer>): Promise<ResultId>;
}
