
import { useState } from "react";
import type { SyntheticEvent } from "react";

import { Toast } from "@base-ui/react/toast";
import { Leaf, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

import {
  useCreateProduct,
  useUpdateProduct,
} from "../hooks/use-product";

import { useCategories } from "../../categories/hooks/use-category";

import type { ProductDTO } from "../dtos/product.dto";

interface ProductFormProps {
  product?: ProductDTO;
  onCancel?: () => void;
}

export function ProductForm({
  product,
  onCancel,
}: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? "");

  const [description, setDescription] = useState(
    product?.description ?? ""
  );

  const [price, setPrice] = useState(
    product ? String(product.price) : ""
  );

  const [picture, setPicture] = useState(
    product?.picture ?? ""
  );

  const [categoryId, setCategoryId] = useState(
    product?.category?.id ?? ""
  );

  const [active, setActive] = useState(
    product?.active ?? true
  );

  const [vegetarian, setVegetarian] = useState(
    product?.vegetarian ?? false
  );

  const [isNew, setIsNew] = useState(
    product?.isNew ?? false
  );

  const toastManager = Toast.useToastManager();

  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const isEditing = !!product;

  const isPending =
    createProduct.isPending || updateProduct.isPending;

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isErrorCategories,
  } = useCategories();

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      toastManager.add({
        title: "Informe o nome do produto.",
      });

      return;
    }

    if (
      !price.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      Number(price) > 99999999.99
    ) {
      toastManager.add({
        title: "Informe um preço válido.",
      });

      return;
    }

    const data = {
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      picture: picture.trim() || null,
      categoryId: categoryId || null,
      active,
      vegetarian,
      isNew,
    };

    if (product) {
      updateProduct.mutate(
        {
          id: product.id,
          data,
        },
        {
          onSuccess: () => {
            toastManager.add({
              title: "Produto atualizado com sucesso!",
            });

            onCancel?.();
          },

          onError: () => {
            toastManager.add({
              title: "Erro ao atualizar produto.",
            });
          },
        }
      );
    } else {
      createProduct.mutate(data, {
        onSuccess: () => {
          toastManager.add({
            title: "Produto cadastrado com sucesso!",
          });

          setName("");
          setDescription("");
          setPrice("");
          setPicture("");
          setCategoryId("");
          setActive(true);
          setVegetarian(false);
          setIsNew(false);
        },

        onError: () => {
          toastManager.add({
            title: "Erro ao cadastrar produto.",
          });
        },
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="product-name">
          Nome do produto
        </Label>

        <Input
          id="product-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Informe o nome"
          maxLength={60}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-description">
          Descrição
        </Label>

        <Input
          id="product-description"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          placeholder="Informe a descrição"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-price">Preço</Label>

        <Input
          id="product-price"
          type="number"
          min="0"
          max="99999999.99"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="0,00"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-picture">
          URL da imagem
        </Label>

        <Input
          id="product-picture"
          type="url"
          value={picture}
          onChange={(event) => setPicture(event.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-category">
          Categoria
        </Label>

        <select
          id="product-category"
          value={categoryId}
          onChange={(event) =>
            setCategoryId(event.target.value)
          }
          disabled={isLoadingCategories || isErrorCategories}
          className="w-full rounded-md border bg-background px-3 py-2 text-sm"
        >
          <option value="">Sem categoria</option>

          {categories
            .filter(
              (category) =>
                category.active ||
                category.id === product?.category?.id
            )
            .map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
                {!category.active && " (Inativa)"}
              </option>
            ))}
        </select>

        {isLoadingCategories && (
          <p>Carregando categorias...</p>
        )}

        {isErrorCategories && (
          <p>Erro ao carregar categorias.</p>
        )}
      </div>

      <div className="space-y-3 rounded-xl border p-4">
        <p className="text-sm font-semibold">
          Características do produto
        </p>

        <div className="flex items-center gap-2">
          <Checkbox
            id="product-active"
            checked={active}
            onCheckedChange={(checked) =>
              setActive(checked === true)
            }
          />

          <Label htmlFor="product-active">
            Produto ativo
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="product-vegetarian"
            checked={vegetarian}
            onCheckedChange={(checked) =>
              setVegetarian(checked === true)
            }
          />

          <Leaf className="h-4 w-4 text-green-600" />

          <Label htmlFor="product-vegetarian">
            Produto vegetariano
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="product-new"
            checked={isNew}
            onCheckedChange={(checked) =>
              setIsNew(checked === true)
            }
          />

          <Sparkles className="h-4 w-4 text-yellow-600" />

          <Label htmlFor="product-new">
            Produto novidade
          </Label>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          type="submit"
          disabled={
            isPending ||
            isLoadingCategories ||
            isErrorCategories
          }
        >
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
