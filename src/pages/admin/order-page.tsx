
import { OrderList } from "@/cases/orders/components/order-list";

export function OrderPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#B91C1C]">
          Pedidos
        </h1>

        <p className="text-sm text-gray-500">
          Acompanhe e gerencie a situação dos pedidos.
        </p>
      </div>

      <OrderList />
    </section>
  );
}
