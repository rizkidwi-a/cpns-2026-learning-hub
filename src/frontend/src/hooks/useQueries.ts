import {
  type Answer,
  type CheatsheetSection,
  type Lembar,
  type LembarSummary,
  type Question,
  type ResultDetail,
  type ResultId,
  type ResultSummary,
  type ScoreResult,
  type Subtest,
  type Topic,
  type TopicId,
  type TopicSummary,
  type TryoutQuestion,
  createActor,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const queryKeys = {
  topics: (subtest: Subtest | null) => ["topics", subtest ?? "all"] as const,
  topic: (id: TopicId) => ["topic", id.toString()] as const,
  practice: (subtest: Subtest) => ["practice", subtest] as const,
  tryout: ["tryoutPackage"] as const,
  myResults: ["myResults"] as const,
  myResult: (id: ResultId) => ["myResult", id.toString()] as const,
  lembarList: (section: CheatsheetSection | null) =>
    ["lembarList", section ?? "all"] as const,
  lembar: (number: bigint) => ["lembar", number.toString()] as const,
};

function useBackend() {
  const { actor, isFetching } = useActor(createActor);
  return { actor, ready: !!actor && !isFetching };
}

export function useListTopics(subtest: Subtest | null = null) {
  const { actor, ready } = useBackend();
  return useQuery<TopicSummary[]>({
    queryKey: queryKeys.topics(subtest),
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTopics(subtest);
    },
    enabled: ready,
  });
}

export function useTopic(id: TopicId | null) {
  const { actor, ready } = useBackend();
  return useQuery<Topic | null>({
    queryKey: id === null ? ["topic", "none"] : queryKeys.topic(id),
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getTopic(id);
    },
    enabled: ready && id !== null,
  });
}

export function usePracticeQuestions(subtest: Subtest) {
  const { actor, ready } = useBackend();
  return useQuery<Question[]>({
    queryKey: queryKeys.practice(subtest),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPracticeQuestions(subtest);
    },
    enabled: ready,
    staleTime: Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: false,
  });
}

/** Paket tryout dibekukan selama sesi agar urutan soal tidak berubah. */
export function useTryoutPackage(enabled = true) {
  const { actor, ready } = useBackend();
  return useQuery<TryoutQuestion[]>({
    queryKey: queryKeys.tryout,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTryoutPackage();
    },
    enabled: ready && enabled,
    staleTime: Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: false,
  });
}

/** Menilai jawaban tanpa menyimpan (untuk pengguna yang belum masuk). */
export function useScoreTryout() {
  const { actor } = useBackend();
  return useMutation<ScoreResult, Error, Answer[]>({
    mutationFn: async (answers) => {
      if (!actor) throw new Error("Server belum siap, coba lagi sebentar.");
      return actor.scoreTryout(answers);
    },
  });
}

/** Menyimpan hasil tryout ke riwayat pengguna yang sudah masuk. */
export function useSubmitTryout() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation<ResultId, Error, Answer[]>({
    mutationFn: async (answers) => {
      if (!actor) throw new Error("Server belum siap, coba lagi sebentar.");
      return actor.submitTryout(answers);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.myResults });
    },
  });
}

export function useMyResults() {
  const { actor, ready } = useBackend();
  return useQuery<ResultSummary[]>({
    queryKey: queryKeys.myResults,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyResults();
    },
    enabled: ready,
  });
}

export function useMyResult(id: ResultId | null) {
  const { actor, ready } = useBackend();
  return useQuery<ResultDetail | null>({
    queryKey: id === null ? ["myResult", "none"] : queryKeys.myResult(id),
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getMyResult(id);
    },
    enabled: ready && id !== null,
  });
}

export function useListLembar(section: CheatsheetSection | null = null) {
  const { actor, ready } = useBackend();
  return useQuery<LembarSummary[]>({
    queryKey: queryKeys.lembarList(section),
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLembar(section);
    },
    enabled: ready,
    staleTime: 5 * 60_000,
  });
}

export function useLembar(number: bigint | null) {
  const { actor, ready } = useBackend();
  return useQuery<Lembar | null>({
    queryKey: number === null ? ["lembar", "none"] : queryKeys.lembar(number),
    queryFn: async () => {
      if (!actor || number === null) return null;
      return actor.getLembar(number);
    },
    enabled: ready && number !== null,
    staleTime: 5 * 60_000,
  });
}

/** Ubah pesan error backend menjadi teks yang ramah pengguna. */
export function errorMessage(error: unknown): string {
  const raw = error instanceof Error ? error.message : String(error);
  if (/unauthorized/i.test(raw)) {
    return "Anda perlu masuk terlebih dahulu untuk mengakses data ini.";
  }
  return "Terjadi kesalahan saat menghubungi server. Silakan coba lagi.";
}
