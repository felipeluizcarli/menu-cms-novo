
import { api } from "@/lib/axios";

import type {
  ProductDTO,
  CreateProductDTO,
  UpdateProductDTO,
} from "../dtos/product.dto";

export const productService = {
  listAll: async (
    categoryId?: string,
    includeInactive: boolean = false
  ): Promise<ProductDTO[]> => {
    const response = await api.get<ProductDTO[]>("/products", {
      params: {
        categoryId,
        includeInactive,
      },
    });

    return response.data;
  },

  findOne: async (id: string): Promise<ProductDTO> => {
    const response = await api.get<ProductDTO>(`/products/${id}`);

    return response.data;
  },

  create: async (data: CreateProductDTO): Promise<ProductDTO> => {
    const response = await api.post<ProductDTO>("/products", data);

    return response.data;
  },

  update: async (
    id: string,
    data: UpdateProductDTO
  ): Promise<ProductDTO> => {
    const response = await api.patch<ProductDTO>(
      `/products/${id}`,
      data
    );

    return response.data;
  },

  remove: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};
