
import { api } from "@/lib/axios";

import type {
  SpotDTO,
  CreateSpotDTO,
  UpdateSpotDTO,
} from "../dtos/spot.dto";

export const spotService = {
  listAll: async (): Promise<SpotDTO[]> => {
    const response = await api.get<SpotDTO[]>("/spots");

    return response.data;
  },

  findOne: async (id: string): Promise<SpotDTO> => {
    const response = await api.get<SpotDTO>(`/spots/${id}`);

    return response.data;
  },

  create: async (data: CreateSpotDTO): Promise<SpotDTO> => {
    const response = await api.post<SpotDTO>("/spots", data);

    return response.data;
  },

  update: async (
    id: string,
    data: UpdateSpotDTO
  ): Promise<SpotDTO> => {
    const response = await api.patch<SpotDTO>(
      `/spots/${id}`,
      data
    );

    return response.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/spots/${id}`);
  },
};
