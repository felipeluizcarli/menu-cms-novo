
import {
  useCategories,
  useDeleteCategory,
} from "../hooks/use-category";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Utensils } from "lucide-react";
import { Toast } from "@base-ui/react/toast";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { CategoryDTO } from "../dtos/categories.dto";

interface CategoryListProps {
  onEdit: (category: CategoryDTO) => void;
}

export function CategoryList({ onEdit }: CategoryListProps) {
  const {
    data: categories = [],
    isLoading,
    isError,
  } = useCategories();

  const deleteCategory = useDeleteCategory();
  const toastManager = Toast.useToastManager();

  function handleDelete(id: string) {
    if (confirm("Deseja realmente excluir esta categoria?")) {
      deleteCategory.mutate(id, {
        onSuccess: () => {
          toastManager.add({
            title: "Categoria excluída com sucesso!",
          });
        },
        onError: () => {
          toastManager.add({
            title: "Erro ao excluir categoria.",
          });
        },
      });
    }
  }

  if (isLoading) {
    return <p>Carregando categorias...</p>;
  }

  if (isError) {
    return <p>Erro ao carregar categorias.</p>;
  }

  if (categories.length === 0) {
    return <p>Nenhuma categoria cadastrada.</p>;
  }

  return (
    <div className="rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Ícone</TableHead>
            <TableHead>Ordem</TableHead>
            <TableHead>Situação</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell className="font-medium">
                {category.name}
              </TableCell>

              <TableCell>
                {category.icon &&
                !category.icon.includes("SEU_PROJECT_ID") ? (
                  <img
                    src={category.icon}
                    alt={category.name}
                    className="h-8 w-8 object-contain"
                  />
                ) : (
                  <Utensils className="h-6 w-6 text-muted-foreground" />
                )}
              </TableCell>

              <TableCell>
                {category.displayOrder}
              </TableCell>

              <TableCell>
                <Badge
                  variant={
                    category.active ? "default" : "secondary"
                  }
                >
                  {category.active ? "Ativa" : "Inativa"}
                </Badge>
              </TableCell>

              <TableCell>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(category)}
                  >
                    Editar
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    disabled={deleteCategory.isPending}
                    onClick={() => handleDelete(category.id)}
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
  );
}
