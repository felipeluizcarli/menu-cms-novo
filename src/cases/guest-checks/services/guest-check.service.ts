
import { api } from "@/lib/axios";

import type {
  GuestCheckDTO,
  CreateGuestCheckDTO,
} from "../dtos/guest-check.dto";

export const guestCheckService = {
  async listAll(): Promise<GuestCheckDTO[]> {
    const { data } = await api.get<GuestCheckDTO[]>(
      "/guest-checks"
    );

    return data;
  },

  async findOne(id: string): Promise<GuestCheckDTO> {
    const { data } = await api.get<GuestCheckDTO>(
      `/guest-checks/${id}`
    );

    return data;
  },

  async create(
    dto: CreateGuestCheckDTO
  ): Promise<GuestCheckDTO> {
    const { data } = await api.post<GuestCheckDTO>(
      "/guest-checks",
      dto
    );

    return data;
  },

  async close(id: string): Promise<GuestCheckDTO> {
    const { data } = await api.patch<GuestCheckDTO>(
      `/guest-checks/${id}/close`
    );

    return data;
  },
};
