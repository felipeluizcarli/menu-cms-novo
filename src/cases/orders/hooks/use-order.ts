
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { orderService } from "../services/order.service";
import type { UpdateOrderStatusDTO } from "../dtos/order.dto";

export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: orderService.listAll,
    refetchInterval: 5000,
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ["orders", "detail", id],
    queryFn: () => orderService.findOne(id),
    enabled: !!id,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: orderService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });

      queryClient.invalidateQueries({
        queryKey: ["guest-checks"],
      });
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateOrderStatusDTO;
    }) => orderService.updateStatus(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });

      queryClient.invalidateQueries({
        queryKey: ["guest-checks"],
      });
    },
  });
}
