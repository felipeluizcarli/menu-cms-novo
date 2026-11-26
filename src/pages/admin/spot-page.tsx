
import { useState } from "react";
import { SpotList } from "@/cases/spots/components/spot-list";
import { SpotForm } from "@/cases/spots/components/spot-form";
import type { SpotDTO } from "@/cases/spots/dtos/spot.dto";

export function SpotPage() {
  const [selectedSpot, setSelectedSpot] =
    useState<SpotDTO | undefined>(undefined);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#B91C1C]">
          Mesas
        </h1>

        <p className="text-sm text-gray-500">
          Gerencie as mesas da lanchonete.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-[#B91C1C]">
          {selectedSpot
            ? "Editar mesa"
            : "Nova mesa"}
        </h2>

        <SpotForm
          key={selectedSpot?.id ?? "new"}
          spot={selectedSpot}
          onCancel={() => setSelectedSpot(undefined)}
        />
      </div>

      <SpotList
        onEdit={setSelectedSpot}
        onDelete={(id) =>
          setSelectedSpot((current) =>
            current?.id === id ? undefined : current
          )
        }
      />
    </section>
  );
}
