
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  Store,
  Armchair,
  ShoppingBag,
  PackageCheck,
  ChefHat,
  ArrowRightLeft,
  LogOut,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { logout } from "@/auth/auth";

const menuItems = [
  {
    name: "Mesas",
    path: "/employee/spots",
    icon: Armchair,
  },
  {
    name: "Pedidos",
    path: "/employee/orders",
    icon: ShoppingBag,
  },
  {
    name: "Pedidos prontos",
    path: "/employee/delivery",
    icon: PackageCheck,
  },
];

export function EmployeeLayout() {
  const navigate = useNavigate();

  function handleSwitchRole() {
    logout();
    navigate("/login?role=admin", { replace: true });
  }

  function handleKitchen() {
    logout();
    navigate("/login?role=kitchen", { replace: true });
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b-4 border-[#FACC15] bg-[#B91C1C] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 p-6">
          <div className="flex items-center gap-3">
            <Store className="h-10 w-10 text-[#FACC15]" />

            <div>
              <h1 className="text-sm font-semibold uppercase">
                Lanchonete
              </h1>

              <h2 className="text-2xl font-bold text-[#FACC15]">
                MONTEIRO
              </h2>

              <p className="text-xs text-white/80">
                Painel de atendimento
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2 rounded-lg px-5 py-3",
                      "text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-[#FACC15] text-[#7F1D1D]"
                        : "text-white hover:bg-white/15"
                    )
                  }
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </NavLink>
              );
            })}

            <button
              type="button"
              onClick={handleKitchen}
              className="flex items-center gap-2 rounded-lg border border-white/50 px-4 py-3 text-sm font-semibold hover:bg-white/15"
            >
              <ChefHat className="h-5 w-5" />
              Cozinha
            </button>

            <button
              type="button"
              onClick={handleSwitchRole}
              className="flex items-center gap-2 rounded-lg border border-white/50 px-4 py-3 text-sm font-semibold hover:bg-white/15"
            >
              <ArrowRightLeft className="h-5 w-5" />
              Administrativo
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold hover:bg-white/15"
            >
              <LogOut className="h-5 w-5" />
              Sair
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        <Outlet />
      </main>

      <footer className="p-6 text-center text-xs text-gray-500">
        Lanchonete Monteiro — Atendimento
      </footer>
    </div>
  );
}
