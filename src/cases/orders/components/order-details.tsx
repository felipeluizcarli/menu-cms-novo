
import type { OrderDTO } from "../dtos/order.dto";
import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface OrderDetailsProps {
  order: OrderDTO;
  onClose: () => void;
}

export function OrderDetails({ order, onClose }: OrderDetailsProps) {
  return (
    <div className="space-y-4 rounded-xl border p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          Detalhes do pedido
        </h2>

        <Button variant="outline" onClick={onClose}>
          Fechar
        </Button>
      </div>

      <div className="space-y-2 text-sm">
        <p>
          <strong>Pedido:</strong> {order.id}
        </p>

        <p>
          <strong>Mesa:</strong>{" "}
          {order.guestCheck?.spot?.name ?? "Não informada"}
        </p>

        <p>
          <strong>Data:</strong>{" "}
          {new Date(order.createdAt).toLocaleString("pt-BR")}
        </p>
      </div>

      {!order.items ? (
        <p>Itens não disponibilizados pela API.</p>
      ) : order.items.length === 0 ? (
        <p>Nenhum item encontrado.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Quantidade</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Subtotal</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {order.items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    {item.product?.name ?? "Não informado"}
                  </TableCell>

                  <TableCell>
                    {item.quantity}
                  </TableCell>

                  <TableCell>
                    {Number(item.price).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>

                  <TableCell>
                    {Number(item.subtotal).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="text-right text-lg font-semibold">
        Total:{" "}
        {Number(order.total).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </div>
    </div>
  );
}
