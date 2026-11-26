
import { useState } from "react";
import { Armchair, Eye, ClipboardList } from "lucide-react";

import { useGuestChecks } from "../hooks/use-guest-check";
import { GuestCheckDetails } from "./guest-check-details";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function GuestCheckList() {
  const [selectedId, setSelectedId] = useState<string>();

  const {
    data: guestChecks = [],
    isLoading,
    isError,
  } = useGuestChecks();

  const selectedGuestCheck = guestChecks.find(
    (guestCheck) => guestCheck.id === selectedId
  );

  function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  if (isLoading) {
    return <p>Carregando comandas...</p>;
  }

  if (isError) {
    return (
      <p className="text-destructive">
        Erro ao carregar comandas.
      </p>
    );
  }

  if (guestChecks.length === 0) {
    return (
      <div className="rounded-xl border p-10 text-center">
        <ClipboardList className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />

        <p className="font-semibold">
          Nenhuma comanda aberta
        </p>

        <p className="text-sm text-muted-foreground">
          As comandas aparecerão após a abertura de um atendimento.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Resumo das comandas */}

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <p className="text-sm text-muted-foreground">
          Comandas abertas
        </p>

        <p className="text-3xl font-bold text-[#B91C1C]">
          {guestChecks.length}
        </p>
      </div>

      {/* Detalhes da comanda selecionada */}

      {selectedGuestCheck && (
        <GuestCheckDetails
          guestCheck={selectedGuestCheck}
          onClose={() => setSelectedId(undefined)}
        />
      )}

      {/* Listagem das comandas */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {guestChecks.map((guestCheck) => {
          const orders = guestCheck.orders ?? [];

          const total = orders.reduce(
            (sum, order) => sum + Number(order.total),
            0
          );

          return (
            <div
              key={guestCheck.id}
              className="space-y-4 rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-yellow-100 p-3">
                  <Armchair className="h-8 w-8 text-[#B91C1C]" />
                </div>

                <div className="flex-1">
                  <h2 className="text-xl font-bold text-[#B91C1C]">
                    Mesa {guestCheck.spot?.name ?? "-"}
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    {orders.length} pedido(s)
                  </p>
                </div>

                <Badge className="bg-green-100 text-green-800">
                  Aberta
                </Badge>
              </div>

              <div className="border-t pt-3 text-sm">
                <p className="text-muted-foreground">
                  Data de abertura
                </p>

                <p>
                  {new Date(
                    guestCheck.createdAt
                  ).toLocaleString("pt-BR")}
                </p>
              </div>

              <div className="flex items-center justify-between border-t pt-3">
                <span className="text-sm font-medium">
                  Total da comanda
                </span>

                <span className="text-xl font-bold text-[#B91C1C]">
                  {guestCheck.orders
                    ? formatCurrency(total)
                    : "Indisponível"}
                </span>
              </div>

              <Button
                className="w-full"
                onClick={() => setSelectedId(guestCheck.id)}
              >
                <Eye className="h-4 w-4" />
                Visualizar comanda
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
