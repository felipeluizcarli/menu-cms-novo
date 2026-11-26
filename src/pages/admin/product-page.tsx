
import { useState } from "react";
import { ProductList } from "@/cases/products/components/product-list";
import { ProductForm } from "@/cases/products/components/product-form";
import type { ProductDTO } from "@/cases/products/dtos/product.dto";

export function ProductPage() {
  const [selectedProduct, setSelectedProduct] =
    useState<ProductDTO | undefined>(undefined);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#B91C1C]">
          Produtos
        </h1>

        <p className="text-sm text-gray-500">
          Gerencie os produtos e preços do cardápio.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-[#B91C1C]">
          {selectedProduct
            ? "Editar produto"
            : "Novo produto"}
        </h2>

        <ProductForm
          key={selectedProduct?.id ?? "new"}
          product={selectedProduct}
          onCancel={() => setSelectedProduct(undefined)}
        />
      </div>

      <ProductList onEdit={setSelectedProduct} />
    </section>
  );
}
