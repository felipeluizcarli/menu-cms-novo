
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { spotService } from "../services/spot.service";
import type { UpdateSpotDTO } from "../dtos/spot.dto";

export function useSpots() {
  return useQuery({
    queryKey: ["spots"],
    queryFn: spotService.listAll,
  });
}

export function useSpot(id: string) {
  return useQuery({
    queryKey: ["spots", "detail", id],
    queryFn: () => spotService.findOne(id),
    enabled: !!id,
  });
}

export function useCreateSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: spotService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["spots"],
      });
    },
  });
}

export function useUpdateSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateSpotDTO;
    }) => spotService.update(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["spots"],
      });
    },
  });
}

export function useDeleteSpot() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: spotService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["spots"],
      });
    },
  });
}
