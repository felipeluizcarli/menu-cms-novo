
import { useState } from "react";

import {
  useProducts,
  useDeleteProduct,
} from "../hooks/use-product";

import { useCategories } from "../../categories/hooks/use-category";
import type { ProductDTO } from "../dtos/product.dto";

import { Toast } from "@base-ui/react/toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  ImageOff,
  Leaf,
  Sparkles,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ProductListProps {
  onEdit: (product: ProductDTO) => void;
}

export function ProductList({ onEdit }: ProductListProps) {
  const [categoryId, setCategoryId] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const deleteProduct = useDeleteProduct();
  const toastManager = Toast.useToastManager();

  const {
    data: products = [],
    isLoading,
    isError,
  } = useProducts(categoryId || undefined, true);

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isErrorCategories,
  } = useCategories();

  const filteredProducts = products.filter((product) => {
    if (statusFilter === "ACTIVE") {
      return product.active;
    }

    if (statusFilter === "INACTIVE") {
      return !product.active;
    }

    return true;
  });

  function handleDelete(id: string) {
    if (confirm("Deseja realmente excluir este produto?")) {
      deleteProduct.mutate(id, {
        onSuccess: () => {
          toastManager.add({
            title: "Produto excluído com sucesso!",
          });
        },

        onError: () => {
          toastManager.add({
            title: "Erro ao excluir produto.",
          });
        },
      });
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <label
            className="text-sm font-medium"
            htmlFor="category-filter"
          >
            Categoria:
          </label>

          <select
            id="category-filter"
            value={categoryId}
            onChange={(event) =>
              setCategoryId(event.target.value)
            }
            disabled={isLoadingCategories || isErrorCategories}
            className="rounded-md border bg-background px-3 py-2 text-sm"
          >
            <option value="">
              Todas as categorias
            </option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <label
            className="text-sm font-medium"
            htmlFor="status-filter"
          >
            Situação:
          </label>

          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className="rounded-md border bg-background px-3 py-2 text-sm"
          >
            <option value="ALL">Todos</option>
            <option value="ACTIVE">Ativos</option>
            <option value="INACTIVE">Inativos</option>
          </select>
        </div>
      </div>

      {isLoadingCategories && (
        <p>Carregando categorias...</p>
      )}

      {isErrorCategories && (
        <p>Erro ao carregar categorias.</p>
      )}

      {isLoading ? (
        <p>Carregando produtos...</p>
      ) : isError ? (
        <p>Erro ao carregar produtos.</p>
      ) : filteredProducts.length === 0 ? (
        <p>Nenhum produto encontrado.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Imagem</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Características</TableHead>
                <TableHead>Situação</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    {product.picture &&
                    !product.picture.includes("SEU_PROJECT_ID") ? (
                      <img
                        src={product.picture}
                        alt={product.name}
                        className="h-12 w-12 rounded-md object-cover"
                      />
                    ) : (
                      <ImageOff className="h-8 w-8 text-muted-foreground" />
                    )}
                  </TableCell>

                  <TableCell className="font-medium">
                    {product.name}
                  </TableCell>

                  <TableCell>
                    {product.category?.name ?? "-"}
                  </TableCell>

                  <TableCell className="max-w-64 whitespace-normal">
                    {product.description || "-"}
                  </TableCell>

                  <TableCell>
                    {Number(product.price).toLocaleString(
                      "pt-BR",
                      {
                        style: "currency",
                        currency: "BRL",
                      }
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {product.vegetarian && (
                        <Badge
                          variant="outline"
                          className="border-green-200 bg-green-100 text-green-700"
                        >
                          <Leaf className="h-3 w-3" />
                          Vegetariano
                        </Badge>
                      )}

                      {product.isNew && (
                        <Badge
                          variant="outline"
                          className="border-yellow-200 bg-yellow-100 text-yellow-700"
                        >
                          <Sparkles className="h-3 w-3" />
                          Novidade
                        </Badge>
                      )}

                      {!product.vegetarian && !product.isNew && (
                        <span className="text-muted-foreground">
                          -
                        </span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        product.active ? "default" : "secondary"
                      }
                    >
                      {product.active ? "Ativo" : "Inativo"}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(product)}
                      >
                        Editar
                      </Button>

                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={deleteProduct.isPending}
                        onClick={() =>
                          handleDelete(product.id)
                        }
                      >
                        Excluir
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
