
import { useState } from "react";
import { CategoryList } from "@/cases/categories/components/category-list";
import { CategoryForm } from "@/cases/categories/components/category-form";
import type { CategoryDTO } from "@/cases/categories/dtos/categories.dto";

export function CategoryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryDTO | undefined>(undefined);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#B91C1C]">
          Categorias
        </h1>

        <p className="text-sm text-gray-500">
          Gerencie as categorias do cardápio.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-[#B91C1C]">
          {selectedCategory
            ? "Editar categoria"
            : "Nova categoria"}
        </h2>

        <CategoryForm
          key={selectedCategory?.id ?? "new"}
          category={selectedCategory}
          onCancel={() => setSelectedCategory(undefined)}
        />
      </div>

      <CategoryList onEdit={setSelectedCategory} />
    </section>
  );
}
