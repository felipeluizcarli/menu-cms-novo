
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { guestCheckService } from "../services/guest-check.service";

import type { CreateGuestCheckDTO } from "../dtos/guest-check.dto";

export function useGuestChecks() {
  return useQuery({
    queryKey: ["guest-checks"],
    queryFn: () => guestCheckService.listAll(),
  });
}

export function useGuestCheck(id: string) {
  return useQuery({
    queryKey: ["guest-checks", "detail", id],
    queryFn: () => guestCheckService.findOne(id),
    enabled: !!id,
  });
}

export function useCreateGuestCheck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateGuestCheckDTO) =>
      guestCheckService.create(dto),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["guest-checks"],
      });
    },
  });
}

export function useCloseGuestCheck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      guestCheckService.close(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["guest-checks"],
      });

      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });
}
