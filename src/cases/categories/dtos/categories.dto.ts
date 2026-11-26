export interface CategoryDTO {
  id: string;
  name: string;
  icon: string | null;
  displayOrder: number;
  active: boolean;
}

export interface CreateCategoryDTO {
  name: string;
  icon?: string | null;
  displayOrder?: number;
  active?: boolean;
}

export interface UpdateCategoryDTO {
  name?: string;
  icon?: string | null;
  displayOrder?: number;
  active?: boolean;
}