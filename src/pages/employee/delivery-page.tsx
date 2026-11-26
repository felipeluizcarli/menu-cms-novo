
import { Toast } from "@base-ui/react/toast";

import {
  Armchair,
  Clock,
  PackageCheck,
  CheckCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  useOrders,
  useUpdateOrderStatus,
} from "@/cases/orders/hooks/use-order";

export function EmployeeDeliveryPage() {
  const toastManager = Toast.useToastManager();

  const {
    data: orders = [],
    isLoading,
    isError,
  } = useOrders();

  const updateStatus = useUpdateOrderStatus();

  const readyOrders = orders.filter(
    (order) => order.status === "READY"
  );

  function handleDelivery(id: string) {
    if (!window.confirm("Confirma a entrega deste pedido?")) {
      return;
    }

    updateStatus.mutate(
      {
        id,
        data: {
          status: "DELIVERY",
        },
      },
      {
        onSuccess: () => {
          toastManager.add({
            title: "Entrega confirmada com sucesso!",
            type: "success",
          });
        },
        onError: () => {
          toastManager.add({
            title: "Erro ao confirmar entrega.",
            type: "error",
          });
        },
      }
    );
  }

  if (isLoading) {
    return <p>Carregando pedidos...</p>;
  }

  if (isError) {
    return <p>Erro ao carregar pedidos.</p>;
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#B91C1C]">
          Pedidos prontos
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Acompanhe os pedidos liberados pela cozinha
          e confirme a entrega.
        </p>
      </div>

      <div className="flex items-center gap-4 rounded-xl border border-green-200 bg-green-50 p-5">
        <PackageCheck className="h-10 w-10 text-green-700" />

        <div>
          <p className="text-sm font-semibold text-green-700">
            Pedidos aguardando entrega
          </p>

          <p className="text-3xl font-bold text-green-700">
            {readyOrders.length}
          </p>
        </div>
      </div>

      {readyOrders.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-gray-50 p-10 text-gray-500">
          <PackageCheck className="h-12 w-12" />

          <p>Nenhum pedido aguardando entrega.</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {readyOrders.map((order) => (
          <div
            key={order.id}
            className="space-y-4 rounded-xl border bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Armchair className="h-7 w-7 text-[#B91C1C]" />

                <h2 className="text-xl font-bold text-[#B91C1C]">
                  Mesa: {order.guestCheck?.spot?.name ?? "-"}
                </h2>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                Pronto
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock className="h-4 w-4" />

              {new Date(order.createdAt).toLocaleString("pt-BR")}
            </div>

            <p className="text-xs text-gray-500">
              Pedido: #{order.id.slice(0, 8)}
            </p>

            <div className="space-y-3 border-y py-4">
              <h3 className="text-sm font-semibold">
                Produtos do pedido
              </h3>

              {!order.items?.length && (
                <p className="text-sm text-gray-500">
                  Nenhum item disponibilizado.
                </p>
              )}

              {order.items?.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-yellow-100 font-bold text-[#B91C1C]">
                    {item.quantity}x
                  </span>

                  <span className="text-sm font-semibold">
                    {item.product?.name ?? "Produto indisponível"}
                  </span>
                </div>
              ))}
            </div>

            <Button
              className="w-full bg-green-600 font-semibold text-white hover:bg-green-700"
              disabled={updateStatus.isPending}
              onClick={() => handleDelivery(order.id)}
            >
              <CheckCircle className="h-5 w-5" />

              {updateStatus.isPending &&
              updateStatus.variables?.id === order.id
                ? "Confirmando..."
                : "Confirmar entrega"}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
