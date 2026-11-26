
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { productService } from "../services/product.service";
import type { UpdateProductDTO } from "../dtos/product.dto";

export function useProducts(
  categoryId?: string,
  includeInactive: boolean = false
) {
  return useQuery({
    queryKey: [
      "products",
      "list",
      categoryId,
      includeInactive,
    ],

    queryFn: () =>
      productService.listAll(categoryId, includeInactive),
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ["products", "detail", id],
    queryFn: () => productService.findOne(id),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateProductDTO;
    }) => productService.update(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productService.remove,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}
