
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Toast } from "@base-ui/react/toast";

import {
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  ImageOff,
  Leaf,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

import { useProducts } from "@/cases/products/hooks/use-product";
import { useCategories } from "@/cases/categories/hooks/use-category";
import { useSpots } from "@/cases/spots/hooks/use-spot";
import { useCreateOrder } from "@/cases/orders/hooks/use-order";

import type { ProductDTO } from "@/cases/products/dtos/product.dto";

interface CartItem {
  product: ProductDTO;
  quantity: number;
}

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function EmployeeOrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const spotId = searchParams.get("spotId") ?? "";

  const [categoryId, setCategoryId] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  const {
    data: products = [],
    isLoading,
    isError,
  } = useProducts(categoryId || undefined);

  const {
    data: categories = [],
    isLoading: loadingCategories,
    isError: categoriesError,
  } = useCategories();

  const {
    data: spots = [],
    isLoading: loadingSpots,
    isError: spotsError,
  } = useSpots();

  const createOrder = useCreateOrder();
  const toastManager = Toast.useToastManager();

  const activeSpots = spots.filter((spot) => spot.active);

  const activeCategories = categories.filter(
    (category) => category.active
  );

  const activeProducts = products.filter(
    (product) =>
      product.active &&
      (!product.category || product.category.active)
  );

  const selectedSpot = activeSpots.find(
    (spot) => spot.id === spotId
  );

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.product.price) * item.quantity,
    0
  );

  function addProduct(product: ProductDTO) {
    setCart((current) => {
      const existing = current.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { product, quantity: 1 }];
    });
  }

  function removeQuantity(productId: string) {
    setCart((current) =>
      current
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeProduct(productId: string) {
    setCart((current) =>
      current.filter(
        (item) => item.product.id !== productId
      )
    );
  }

  function handleCreateOrder() {
    if (!selectedSpot) {
      toastManager.add({
        title: "Selecione uma mesa válida.",
      });

      return;
    }

    if (cart.length === 0) {
      toastManager.add({
        title: "Adicione produtos ao pedido.",
      });

      return;
    }

    createOrder.mutate(
      {
        spotId: selectedSpot.id,

        items: cart.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      },
      {
        onSuccess: () => {
          toastManager.add({
            title: "Pedido enviado com sucesso!",
          });

          setCart([]);
        },

        onError: () => {
          toastManager.add({
            title: "Erro ao enviar pedido.",
          });
        },
      }
    );
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#B91C1C]">
          Novo pedido
        </h1>

        <p className="text-sm text-muted-foreground">
          Selecione os produtos para montar o pedido.
        </p>
      </div>

      <div className="space-y-2 rounded-xl border p-4">
        <Label htmlFor="spot">Selecionar mesa</Label>

        <select
          id="spot"
          value={spotId}
          disabled={loadingSpots || createOrder.isPending}
          onChange={(event) =>
            setSearchParams(
              event.target.value
                ? { spotId: event.target.value }
                : {}
            )
          }
          className="w-full rounded-lg border bg-white p-3"
        >
          <option value="">
            Selecione uma mesa
          </option>

          {activeSpots.map((spot) => (
            <option key={spot.id} value={spot.id}>
              {spot.name}
            </option>
          ))}
        </select>

        {loadingSpots && <p>Carregando mesas...</p>}

        {spotsError && (
          <p className="text-destructive">
            Erro ao carregar mesas.
          </p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <h2 className="text-xl font-bold text-[#B91C1C]">
            Cardápio
          </h2>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={categoryId === "" ? "default" : "outline"}
              onClick={() => setCategoryId("")}
            >
              Todos
            </Button>

            {activeCategories.map((category) => (
              <Button
                key={category.id}
                variant={
                  categoryId === category.id
                    ? "default"
                    : "outline"
                }
                onClick={() => setCategoryId(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {loadingCategories && (
            <p>Carregando categorias...</p>
          )}

          {categoriesError && (
            <p className="text-destructive">
              Erro ao carregar categorias.
            </p>
          )}

          {isLoading && <p>Carregando produtos...</p>}

          {isError && (
            <p className="text-destructive">
              Erro ao carregar produtos.
            </p>
          )}

          {!isLoading &&
            !isError &&
            activeProducts.length === 0 && (
              <p>Nenhum produto encontrado.</p>
            )}

          <div className="grid gap-4 sm:grid-cols-2">
            {activeProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm"
              >
                {product.picture &&
                !product.picture.includes("SEU_PROJECT_ID") ? (
                  <img
                    src={product.picture}
                    alt={product.name}
                    className="h-40 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-40 items-center justify-center bg-gray-100">
                    <ImageOff className="h-10 w-10 text-gray-400" />
                  </div>
                )}

                <div className="flex flex-1 flex-col gap-3 p-4">
                  <h3 className="font-bold">
                    {product.name}
                  </h3>

                  {(product.vegetarian || product.isNew) && (
                    <div className="flex flex-wrap gap-2">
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
                    </div>
                  )}

                  <p className="text-sm text-muted-foreground">
                    {product.description}
                  </p>

                  <p className="mt-auto text-lg font-bold text-[#B91C1C]">
                    {formatCurrency(Number(product.price))}
                  </p>

                  <Button
                    disabled={createOrder.isPending}
                    onClick={() => addProduct(product)}
                  >
                    <Plus className="h-4 w-4" />
                    Adicionar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="h-fit space-y-4 rounded-xl border bg-yellow-50 p-5">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-[#B91C1C]" />

            <h2 className="text-xl font-bold text-[#B91C1C]">
              Meu pedido
            </h2>
          </div>

          <p className="text-sm text-muted-foreground">
            {selectedSpot?.name ?? "Nenhuma mesa selecionada"}
          </p>

          {cart.length === 0 && (
            <p className="py-4 text-sm text-gray-500">
              Nenhum produto adicionado.
            </p>
          )}

          {cart.map((item) => (
            <div
              key={item.product.id}
              className="space-y-3 border-b pb-4"
            >
              <div className="flex justify-between gap-2">
                <span className="font-semibold">
                  {item.product.name}
                </span>

                <Button
                  variant="ghost"
                  size="icon"
                  disabled={createOrder.isPending}
                  onClick={() =>
                    removeProduct(item.product.id)
                  }
                >
                  <Trash2 className="h-4 w-4 text-[#B91C1C]" />
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={createOrder.isPending}
                    onClick={() =>
                      removeQuantity(item.product.id)
                    }
                  >
                    <Minus className="h-4 w-4" />
                  </Button>

                  <span>{item.quantity}</span>

                  <Button
                    variant="outline"
                    size="icon"
                    disabled={createOrder.isPending}
                    onClick={() => addProduct(item.product)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <span className="font-semibold">
                  {formatCurrency(
                    Number(item.product.price) * item.quantity
                  )}
                </span>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-4">
            <span className="font-semibold">
              Total
            </span>

            <span className="text-2xl font-bold text-[#B91C1C]">
              {formatCurrency(total)}
            </span>
          </div>

          <Button
            className="w-full"
            disabled={
              !selectedSpot ||
              cart.length === 0 ||
              createOrder.isPending
            }
            onClick={handleCreateOrder}
          >
            {createOrder.isPending
              ? "Enviando pedido..."
              : "Enviar pedido"}
          </Button>

          <Button
            variant="outline"
            className="w-full"
            disabled={
              cart.length === 0 || createOrder.isPending
            }
            onClick={() => setCart([])}
          >
            Limpar pedido
          </Button>
        </aside>
      </div>
    </section>
  );
}
