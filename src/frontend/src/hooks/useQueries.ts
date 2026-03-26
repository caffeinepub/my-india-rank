import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Student } from "../backend.d";
import { useActor } from "./useActor";

export function useGetRegistrations() {
  const { actor, isFetching } = useActor();
  return useQuery<Student[]>({
    queryKey: ["registrations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRegistrations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (student: Student) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitRegistration(student);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
    },
  });
}
