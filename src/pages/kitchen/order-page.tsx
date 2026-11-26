
import { Toast } from "@base-ui/react/toast";

import {
  ClipboardList,
  CookingPot,
  CheckCircle,
  Armchair,
  Clock,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  useOrders,
  useUpdateOrderStatus,
} from "@/cases/orders/hooks/use-order";

import type {
  OrderStatus,
} from "@/cases/orders/dtos/order.dto";

export function KitchenOrderPage() {
  const toastManager = Toast.useToastManager();

  const {
    data: orders = [],
    isLoading,
    isError,
  } = useOrders();

  const updateStatus = useUpdateOrderStatus();

  const columns = [
    {
      title: "Novos pedidos",
      status: "NEW",
      color: "border-yellow-300 bg-yellow-50",
      textColor: "text-yellow-700",
      icon: ClipboardList,
    },
    {
      title: "Em preparação",
      status: "PREPARING",
      color: "border-blue-300 bg-blue-50",
      textColor: "text-blue-700",
      icon: CookingPot,
    },
    {
      title: "Prontos",
      status: "READY",
      color: "border-green-300 bg-green-50",
      textColor: "text-green-700",
      icon: CheckCircle,
    },
  ];

  function handleUpdateStatus(
    id: string,
    status: OrderStatus
  ) {
    updateStatus.mutate(
      {
        id,
        data: { status },
      },
      {
        onSuccess: () => {
          toastManager.add({
            title: "Pedido atualizado com sucesso!",
            type: "success",
          });
        },
        onError: () => {
          toastManager.add({
            title: "Erro ao atualizar pedido.",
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
          Controle de preparação
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Acompanhe e prepare os pedidos enviados pelo atendimento.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {columns.map((column) => {
          const columnOrders = orders.filter(
            (order) => order.status === column.status
          );

          const Icon = column.icon;

          return (
            <div
              key={column.status}
              className="min-h-[500px] space-y-4 rounded-xl border bg-gray-100 p-4"
            >
              <div
                className={`rounded-lg border p-4 ${column.color}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex items-center gap-2 font-semibold ${column.textColor}`}
                  >
                    <Icon className="h-5 w-5" />
                    {column.title}
                  </div>

                  <span
                    className={`text-2xl font-bold ${column.textColor}`}
                  >
                    {columnOrders.length}
                  </span>
                </div>
              </div>

              {columnOrders.length === 0 && (
                <p className="py-8 text-center text-sm text-gray-500">
                  Nenhum pedido nesta etapa.
                </p>
              )}

              {columnOrders.map((order) => (
                <div
                  key={order.id}
                  className="space-y-4 rounded-xl border bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Armchair className="h-6 w-6 text-[#B91C1C]" />

                      <h2 className="text-xl font-bold text-[#B91C1C]">
                        Mesa: {order.guestCheck?.spot?.name ?? "-"}
                      </h2>
                    </div>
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

                  {order.status === "NEW" && (
                    <Button
                      className="w-full bg-[#FACC15] font-semibold text-[#7F1D1D] hover:bg-yellow-400"
                      disabled={updateStatus.isPending}
                      onClick={() =>
                        handleUpdateStatus(
                          order.id,
                          "PREPARING"
                        )
                      }
                    >
                      <CookingPot className="h-5 w-5" />
                      Iniciar preparação
                    </Button>
                  )}

                  {order.status === "PREPARING" && (
                    <Button
                      className="w-full bg-green-600 font-semibold text-white hover:bg-green-700"
                      disabled={updateStatus.isPending}
                      onClick={() =>
                        handleUpdateStatus(
                          order.id,
                          "READY"
                        )
                      }
                    >
                      <CheckCircle className="h-5 w-5" />
                      Marcar como pronto
                    </Button>
                  )}

                  {order.status === "READY" && (
                    <div className="flex items-center justify-center gap-2 rounded-lg bg-green-50 p-3 text-sm font-semibold text-green-700">
                      <CheckCircle className="h-5 w-5" />
                      Aguardando entrega
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
