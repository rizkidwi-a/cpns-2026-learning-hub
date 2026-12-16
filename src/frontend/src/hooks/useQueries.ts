import {
  CheatsheetSection,
  type Lembar,
  type LembarSummary,
  Subtest,
  type Topic,
  type TopicId,
  type TopicSummary,
} from "@/backend";
import { useQuery } from "@tanstack/react-query";

const localQuery = {
  networkMode: "always",
  staleTime: Number.POSITIVE_INFINITY,
  retry: false,
} as const;

const loadTopics = () =>
  import("@/data/topik.json").then((data) => data.default);
const loadLembar = () =>
  import("@/data/lembar.json").then((data) => data.default);

type RawTopic = Awaited<ReturnType<typeof loadTopics>>[number];
type RawLembar = Awaited<ReturnType<typeof loadLembar>>[number];

function toTopicSummary({
  id,
  subtest,
  title,
  summary,
}: RawTopic): TopicSummary {
  return {
    id: BigInt(id),
    subtest: Subtest[subtest as keyof typeof Subtest],
    title,
    summary,
  };
}

function toLembarSummary({
  number,
  section,
  bab,
  title,
}: RawLembar): LembarSummary {
  return {
    number: BigInt(number),
    section: CheatsheetSection[section as keyof typeof CheatsheetSection],
    ...(bab === null ? {} : { bab }),
    title,
  };
}

export function useListTopics(subtest: Subtest | null = null) {
  return useQuery<TopicSummary[]>({
    ...localQuery,
    queryKey: ["topics", subtest],
    queryFn: async () =>
      (await loadTopics())
        .filter((topic) => subtest === null || topic.subtest === subtest)
        .map(toTopicSummary),
  });
}

export function useTopic(id: TopicId | null) {
  return useQuery<Topic | null>({
    ...localQuery,
    queryKey: ["topic", id?.toString() ?? null],
    queryFn: async () => {
      if (id === null || id < 1n) return null;
      const topic = (await loadTopics()).find((item) => BigInt(item.id) === id);
      if (!topic) return null;
      return { ...toTopicSummary(topic), body: topic.body, tips: topic.tips };
    },
  });
}

export function useListLembar(section: CheatsheetSection | null = null) {
  return useQuery<LembarSummary[]>({
    ...localQuery,
    queryKey: ["lembarList", section],
    queryFn: async () =>
      (await loadLembar())
        .filter((lembar) => section === null || lembar.section === section)
        .map(toLembarSummary),
  });
}

export function useLembar(number: bigint | null) {
  return useQuery<Lembar | null>({
    ...localQuery,
    queryKey: ["lembar", number?.toString() ?? null],
    queryFn: async () => {
      if (number === null || number < 1n) return null;
      const lembar = (await loadLembar()).find(
        (item) => BigInt(item.number) === number,
      );
      if (!lembar) return null;
      return {
        ...toLembarSummary(lembar),
        cues: lembar.cues,
        summary: lembar.summary,
        // Generator memvalidasi diskriminan blok yang diinfer TypeScript sebagai string.
        notes: lembar.notes as Lembar["notes"],
      };
    },
  });
}

export function errorMessage(_error: unknown): string {
  return "Data materi lokal tidak dapat dimuat";
}
