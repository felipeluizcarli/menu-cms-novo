
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Toast } from "@base-ui/react/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

import {
  useCreateCategory,
  useUpdateCategory,
} from "../hooks/use-category";

import type { CategoryDTO } from "../dtos/categories.dto";

interface CategoryFormProps {
  category?: CategoryDTO;
  onCancel?: () => void;
}

export function CategoryForm({
  category,
  onCancel,
}: CategoryFormProps) {
  const [name, setName] = useState(category?.name ?? "");
  const [icon, setIcon] = useState(category?.icon ?? "");
  const [displayOrder, setDisplayOrder] = useState(
    String(category?.displayOrder ?? 0)
  );
  const [active, setActive] = useState(category?.active ?? true);

  const toastManager = Toast.useToastManager();

  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();

  const isEditing = !!category;

  const isPending =
    createCategory.isPending || updateCategory.isPending;

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      toastManager.add({
        title: "Informe o nome da categoria.",
      });

      return;
    }

    const order = Number(displayOrder);

    if (
      !displayOrder.trim() ||
      !Number.isInteger(order) ||
      order < 0 ||
      order > 2147483647
    ) {
      toastManager.add({
        title: "Informe uma ordem de exibição válida.",
      });

      return;
    }

    const data = {
      name: name.trim(),
      icon: icon.trim() || null,
      displayOrder: order,
      active,
    };

    if (category) {
      updateCategory.mutate(
        {
          id: category.id,
          data,
        },
        {
          onSuccess: () => {
            toastManager.add({
              title: "Categoria atualizada com sucesso!",
            });

            onCancel?.();
          },
          onError: () => {
            toastManager.add({
              title: "Erro ao atualizar categoria.",
            });
          },
        }
      );
    } else {
      createCategory.mutate(data, {
        onSuccess: () => {
          toastManager.add({
            title: "Categoria cadastrada com sucesso!",
          });

          setName("");
          setIcon("");
          setDisplayOrder("0");
          setActive(true);
        },
        onError: () => {
          toastManager.add({
            title: "Erro ao cadastrar categoria.",
          });
        },
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome da categoria</Label>

        <Input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Informe o nome"
          maxLength={60}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="icon">URL do ícone</Label>

        <Input
          id="icon"
          type="url"
          value={icon}
          onChange={(event) => setIcon(event.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="displayOrder">
          Ordem de exibição
        </Label>

        <Input
          id="displayOrder"
          type="number"
          min={0}
          max={2147483647}
          step={1}
          value={displayOrder}
          onChange={(event) =>
            setDisplayOrder(event.target.value)
          }
          required
        />

        <p className="text-xs text-muted-foreground">
          Quanto menor o número, mais acima a categoria
          será exibida.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="active"
          checked={active}
          onCheckedChange={(checked) =>
            setActive(checked === true)
          }
        />

        <Label htmlFor="active">Categoria ativa</Label>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Salvando..."
            : isEditing
              ? "Salvar alterações"
              : "Cadastrar"}
        </Button>

        {isEditing && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isPending}
          >
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}
