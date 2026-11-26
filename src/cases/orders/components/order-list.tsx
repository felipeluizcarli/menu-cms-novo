
import { useState } from "react";
import { Toast } from "@base-ui/react/toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

import { useOrders, useUpdateOrderStatus } from "../hooks/use-order";
import type { OrderStatus } from "../dtos/order.dto";
import { OrderDetails } from "./order-details";

import {
  Eye,
  CookingPot,
  CheckCircle,
  PackageCheck,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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

const actionIcons = {
  NEW: CookingPot,
  PREPARING: CheckCircle,
  READY: PackageCheck,
  DELIVERY: CheckCircle,
};

export function OrderList() {
  const [selectedOrderId, setSelectedOrderId] = useState<string>();

  const [statusFilter, setStatusFilter] = useState<
    OrderStatus | "ALL"
  >("ALL");

  const {
    data: orders = [],
    isLoading,
    isError,
  } = useOrders();

  const updateOrderStatus = useUpdateOrderStatus();
  const toastManager = Toast.useToastManager();

  const selectedOrder = orders.find(
    (order) => order.id === selectedOrderId
  );

  const filteredOrders = orders.filter(
    (order) =>
      statusFilter === "ALL" ||
      order.status === statusFilter
  );

  function handleUpdateStatus(id: string, status: OrderStatus) {
    const confirmed = window.confirm(
      `Deseja alterar a situação do pedido para "${statusLabels[status]}"?`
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
            title: "Situação do pedido atualizada com sucesso!",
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

  if (isLoading) {
    return <p>Carregando pedidos...</p>;
  }

  if (isError) {
    return (
      <p className="text-destructive">
        Erro ao carregar pedidos.
      </p>
    );
  }

  return (
    <div className="space-y-6">

      {/* Resumo dos pedidos */}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {(
          ["NEW", "PREPARING", "READY", "DELIVERY"] as OrderStatus[]
        ).map((status) => (
          <div
            key={status}
            className="space-y-3 rounded-xl border bg-white p-5 shadow-sm"
          >
            <Badge className={cn(statusColors[status])}>
              {statusLabels[status]}
            </Badge>

            <p className="text-3xl font-bold text-[#B91C1C]">
              {
                orders.filter(
                  (order) => order.status === status
                ).length
              }
            </p>

            <p className="text-sm text-muted-foreground">
              Pedidos
            </p>
          </div>
        ))}
      </div>

      {/* Filtro por situação */}

      <div className="flex flex-wrap gap-2">
        <Button
          variant={statusFilter === "ALL" ? "default" : "outline"}
          onClick={() => setStatusFilter("ALL")}
        >
          Todos ({orders.length})
        </Button>

        {(
          ["NEW", "PREPARING", "READY", "DELIVERY"] as OrderStatus[]
        ).map((status) => (
          <Button
            key={status}
            variant={
              statusFilter === status
                ? "default"
                : "outline"
            }
            onClick={() => setStatusFilter(status)}
          >
            {statusLabels[status]}
          </Button>
        ))}
      </div>

      {/* Detalhes do pedido */}

      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrderId(undefined)}
        />
      )}

      {/* Listagem dos pedidos */}

      {filteredOrders.length === 0 ? (
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          Nenhum pedido encontrado.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pedido</TableHead>
                <TableHead>Mesa</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Situação</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredOrders.map((order) => {
                const newStatus = nextStatus[order.status];
                const ActionIcon = actionIcons[order.status];

                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">
                      {order.id.slice(0, 8)}
                    </TableCell>

                    <TableCell>
                      {order.guestCheck?.spot?.name ?? "-"}
                    </TableCell>

                    <TableCell>
                      {new Date(order.createdAt).toLocaleString(
                        "pt-BR"
                      )}
                    </TableCell>

                    <TableCell className="font-semibold">
                      {Number(order.total).toLocaleString(
                        "pt-BR",
                        {
                          style: "currency",
                          currency: "BRL",
                        }
                      )}
                    </TableCell>

                    <TableCell>
                      <Badge
                        className={cn(
                          statusColors[order.status]
                        )}
                      >
                        {statusLabels[order.status]}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setSelectedOrderId(order.id)
                          }
                        >
                          <Eye className="h-4 w-4" />
                          Detalhes
                        </Button>

                        {newStatus ? (
                          <Button
                            size="sm"
                            disabled={updateOrderStatus.isPending}
                            onClick={() =>
                              handleUpdateStatus(
                                order.id,
                                newStatus
                              )
                            }
                          >
                            <ActionIcon className="h-4 w-4" />

                            {updateOrderStatus.isPending &&
                            updateOrderStatus.variables?.id === order.id
                              ? "Atualizando..."
                              : actionLabels[order.status]}
                          </Button>
                        ) : (
                          <span className="flex items-center gap-1 text-sm font-medium text-green-700">
                            <CheckCircle className="h-4 w-4" />
                            Finalizado
                          </span>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
