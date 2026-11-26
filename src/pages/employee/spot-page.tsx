
import { useNavigate } from "react-router-dom";
import { Armchair } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSpots } from "@/cases/spots/hooks/use-spot";

export function EmployeeSpotPage() {
  const navigate = useNavigate();

  const {
    data: spots = [],
    isLoading,
    isError,
  } = useSpots();

  const activeSpots = spots
    .filter((spot) => spot.active)
    .sort((a, b) =>
      a.name.localeCompare(b.name, "pt-BR", {
        numeric: true,
      })
    );

  if (isLoading) {
    return <p>Carregando mesas...</p>;
  }

  if (isError) {
    return <p>Erro ao carregar mesas.</p>;
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#B91C1C]">
          Mesas
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Selecione uma mesa para iniciar um pedido.
        </p>
      </div>

      {activeSpots.length === 0 && (
        <p>Nenhuma mesa ativa encontrada.</p>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {activeSpots.map((spot) => (
          <div
            key={spot.id}
            className="flex flex-col items-center gap-4 rounded-xl border bg-white p-6 shadow-sm transition-colors hover:border-[#B91C1C]"
          >
            <Armchair className="h-12 w-12 text-[#B91C1C]" />

            <h2 className="text-lg font-bold text-[#B91C1C]">
              {spot.name}
            </h2>

            <Button
              className="w-full bg-[#FACC15] font-semibold text-[#7F1D1D] hover:bg-yellow-400"
              onClick={() =>
                navigate(`/employee/orders?spotId=${spot.id}`)
              }
            >
              Novo pedido
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
