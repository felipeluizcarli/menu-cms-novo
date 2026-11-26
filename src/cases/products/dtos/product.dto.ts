
import type { CategoryDTO } from "@/cases/categories/dtos/categories.dto";

export interface ProductDTO {
  id: string;
  name: string;
  description?: string | null;
  price: number | string;
  picture?: string | null;
  active: boolean;
  vegetarian: boolean;
  isNew: boolean;
  category: CategoryDTO | null;
}

export interface CreateProductDTO {
  name: string;
  description?: string;
  price: number;
  picture?: string | null;
  categoryId?: string | null;
  active?: boolean;
  vegetarian?: boolean;
  isNew?: boolean;
}

export interface UpdateProductDTO {
  name?: string;
  description?: string;
  price?: number;
  picture?: string | null;
  categoryId?: string | null;
  active?: boolean;
  vegetarian?: boolean;
  isNew?: boolean;
}
