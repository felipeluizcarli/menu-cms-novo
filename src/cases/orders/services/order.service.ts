
import { api } from "@/lib/axios";

import type {
  CreateOrderDTO,
  OrderDTO,
  UpdateOrderStatusDTO,
} from "../dtos/order.dto";

export const orderService = {
  listAll: async (): Promise<OrderDTO[]> => {
    const response = await api.get<OrderDTO[]>("/orders");

    return response.data;
  },

  findOne: async (id: string): Promise<OrderDTO> => {
    const response = await api.get<OrderDTO>(`/orders/${id}`);

    return response.data;
  },

  create: async (data: CreateOrderDTO): Promise<OrderDTO> => {
    const response = await api.post<OrderDTO>("/orders", data);

    return response.data;
  },

  updateStatus: async (
    id: string,
    data: UpdateOrderStatusDTO
  ): Promise<OrderDTO> => {
    const response = await api.patch<OrderDTO>(
      `/orders/${id}/status`,
      data
    );

    return response.data;
  },
};
