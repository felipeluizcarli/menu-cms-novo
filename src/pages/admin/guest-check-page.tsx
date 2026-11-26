
import { GuestCheckList } from "@/cases/guest-checks/components/guest-check-list";

export function GuestCheckPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#B91C1C]">
          Comandas
        </h1>

        <p className="text-sm text-gray-500">
          Consulte as informações das comandas.
        </p>
      </div>

      <GuestCheckList />
    </section>
  );
}
