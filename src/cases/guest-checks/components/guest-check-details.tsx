
import { Toast } from "@base-ui/react/toast";

import {
  X,
  ClipboardList,
  CheckCircle,
  CookingPot,
  PackageCheck,
} from "lucide-react";

import type { GuestCheckDTO } from "../dtos/guest-check.dto";
import type { OrderStatus } from "../../orders/dtos/order.dto";

import { useCloseGuestCheck } from "../hooks/use-guest-check";
import { useUpdateOrderStatus } from "../../orders/hooks/use-order";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface GuestCheckDetailsProps {
  guestCheck: GuestCheckDTO;
  onClose: () => void;
}

const statusLabels: Record<OrderStatus, string> = {
  NEW: "Novo",
  PREPARING: "Em preparação",
  READY: "Pronto",
  DELIVERY: "Entregue",
};

const statusColors: Record<OrderStatus, string> = {
  NEW: "bg-yellow-100 text-yellow-800",
  PREPARING: "bg-blue-100 text-blue-800",
  READY: "bg-green-100 text-green-800",
  DELIVERY: "bg-gray-100 text-gray-700",
};

const nextStatus: Record<OrderStatus, OrderStatus | undefined> = {
  NEW: "PREPARING",
  PREPARING: "READY",
  READY: "DELIVERY",
  DELIVERY: undefined,
};

const actionLabels: Record<OrderStatus, string> = {
  NEW: "Iniciar preparação",
  PREPARING: "Marcar como pronto",
  READY: "Confirmar entrega",
  DELIVERY: "Finalizado",
};

export function GuestCheckDetails({
  guestCheck,
  onClose,
}: GuestCheckDetailsProps) {

  const toastManager = Toast.useToastManager();

  const closeGuestCheck = useCloseGuestCheck();
  const updateOrderStatus = useUpdateOrderStatus();

  const orders = guestCheck.orders ?? [];

  const total = orders.reduce(
    (sum, order) => sum + Number(order.total),
    0
  );

  const hasPendingOrders = orders.some(
    (order) => order.status !== "DELIVERY"
  );

  const canClose =
    guestCheck.status === "OPENED" &&
    guestCheck.orders !== undefined &&
    !hasPendingOrders;

  function formatCurrency(value: number | string) {
    return Number(value).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function handleUpdateStatus(
    id: string,
    status: OrderStatus
  ) {
    const confirmed = window.confirm(
      `Deseja alterar a situação para "${statusLabels[status]}"?`
    );

    if (!confirmed) {
      return;
    }

    updateOrderStatus.mutate(
      {
        id,
        data: { status },
      },
      {
        onSuccess: () => {
          toastManager.add({
            title: "Situação do pedido atualizada!",
          });
        },

        onError: () => {
          toastManager.add({
            title: "Erro ao atualizar situação do pedido.",
          });
        },
      }
    );
  }

  function handleCloseGuestCheck() {
    if (!canClose) {
      return;
    }

    const confirmed = window.confirm(
      `Deseja fechar esta comanda no valor de ${formatCurrency(total)}?`
    );

    if (!confirmed) {
      return;
    }

    closeGuestCheck.mutate(guestCheck.id, {
      onSuccess: () => {
        toastManager.add({
          title: "Comanda fechada com sucesso!",
        });

        onClose();
      },

      onError: () => {
        toastManager.add({
          title: "Erro ao fechar comanda.",
        });
      },
    });
  }

  return (
    <div className="space-y-6 rounded-xl border bg-white p-6 shadow-sm">

      {/* Cabeçalho */}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#B91C1C]">
            Comanda - Mesa {guestCheck.spot?.name ?? "-"}
          </h2>

          <p className="text-sm text-muted-foreground">
            Aberta em{" "}
            {new Date(
              guestCheck.createdAt
            ).toLocaleString("pt-BR")}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
          Voltar
        </Button>
      </div>

      <Badge
        variant={
          guestCheck.status === "OPENED"
            ? "default"
            : "secondary"
        }
      >
        {guestCheck.status === "OPENED"
          ? "Aberta"
          : "Fechada"}
      </Badge>

      {/* Pedidos vinculados */}

      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <ClipboardList className="h-5 w-5" />
          Pedidos da comanda
        </h3>

        {!guestCheck.orders ? (
          <p className="text-destructive">
            Pedidos não disponibilizados pela API.
          </p>
        ) : orders.length === 0 ? (
          <p className="text-muted-foreground">
            Nenhum pedido registrado nesta comanda.
          </p>
        ) : (
          orders.map((order, index) => {
            const newStatus = nextStatus[order.status];

            return (
              <div
                key={order.id}
                className="space-y-4 rounded-xl border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-semibold">
                      Pedido {index + 1}
                    </h4>

                    <p className="text-xs text-muted-foreground">
                      {new Date(
                        order.createdAt
                      ).toLocaleString("pt-BR")}
                    </p>
                  </div>

                  <Badge className={statusColors[order.status]}>
                    {statusLabels[order.status]}
                  </Badge>
                </div>

                {/* Produtos do pedido */}

                <div className="space-y-3 border-t pt-3">
                  {(order.items ?? []).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-medium">
                          {item.quantity}x{" "}
                          {item.product?.name ?? "Produto"}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          Unitário: {formatCurrency(item.price)}
                        </p>
                      </div>

                      <span className="font-medium">
                        {formatCurrency(item.subtotal)}
                      </span>
                    </div>
                  ))}

                  {!order.items && (
                    <p className="text-sm text-muted-foreground">
                      Itens não disponibilizados pela API.
                    </p>
                  )}
                </div>

                {/* Total individual */}

                <div className="flex items-center justify-between border-t pt-3">
                  <span className="font-medium">
                    Total do pedido
                  </span>

                  <span className="font-bold text-[#B91C1C]">
                    {formatCurrency(order.total)}
                  </span>
                </div>

                {/* Controle de status */}

                {newStatus ? (
                  <Button
                    className="w-full"
                    disabled={
                      updateOrderStatus.isPending ||
                      closeGuestCheck.isPending
                    }
                    onClick={() =>
                      handleUpdateStatus(order.id, newStatus)
                    }
                  >
                    {order.status === "NEW" && (
                      <CookingPot className="h-4 w-4" />
                    )}

                    {order.status === "PREPARING" && (
                      <CheckCircle className="h-4 w-4" />
                    )}

                    {order.status === "READY" && (
                      <PackageCheck className="h-4 w-4" />
                    )}

                    {updateOrderStatus.isPending &&
                    updateOrderStatus.variables?.id === order.id
                      ? "Atualizando..."
                      : actionLabels[order.status]}
                  </Button>
                ) : (
                  <div className="flex items-center gap-2 text-sm font-medium text-green-700">
                    <CheckCircle className="h-4 w-4" />
                    Pedido entregue
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Total acumulado */}

      <div className="space-y-4 rounded-xl border bg-yellow-50 p-5">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">
            Total da comanda
          </span>

          <span className="text-3xl font-bold text-[#B91C1C]">
            {guestCheck.orders
              ? formatCurrency(total)
              : "Indisponível"}
          </span>
        </div>

        <Button
          className="w-full"
          disabled={
            !canClose ||
            closeGuestCheck.isPending ||
            updateOrderStatus.isPending
          }
          onClick={handleCloseGuestCheck}
        >
          {closeGuestCheck.isPending
            ? "Fechando comanda..."
            : "Fechar comanda"}
        </Button>

        {hasPendingOrders && (
          <p className="text-center text-sm text-muted-foreground">
            Todos os pedidos devem ser entregues antes de fechar a comanda.
          </p>
        )}
      </div>
    </div>
  );
}
