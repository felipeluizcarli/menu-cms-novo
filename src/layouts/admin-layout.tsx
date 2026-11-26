
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { cn } from "@/lib/utils";
import { logout } from "@/auth/auth";

import {
  Layers,
  Utensils,
  Armchair,
  ClipboardList,
  ShoppingBag,
  Store,
  ArrowRightLeft,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    name: "Categorias",
    path: "/admin/categories",
    icon: Layers,
  },
  {
    name: "Produtos",
    path: "/admin/products",
    icon: Utensils,
  },
  {
    name: "Mesas",
    path: "/admin/spots",
    icon: Armchair,
  },
  {
    name: "Comandas",
    path: "/admin/guest-checks",
    icon: ClipboardList,
  },
  {
    name: "Pedidos",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
];

export function AdminLayout() {
  const navigate = useNavigate();

  function handleSwitchRole() {
    logout();
    navigate("/login?role=employee", { replace: true });
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-white md:flex">
      <aside className="bg-[#B91C1C] text-white md:w-64 md:shrink-0">
        <div className="border-b border-white/20 p-6 text-center">
          <Store className="mx-auto mb-3 h-10 w-10 text-[#FACC15]" />

          <h1 className="text-sm font-semibold uppercase tracking-widest">
            Lanchonete
          </h1>

          <h2 className="text-3xl font-bold text-[#FACC15]">
            MONTEIRO
          </h2>

          <p className="mt-3 text-xs text-white/80">
            Painel administrativo
          </p>
        </div>

        <nav className="space-y-2 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-4 py-3",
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
        </nav>

        <div className="space-y-3 border-t border-white/20 p-4">
          <button
            type="button"
            onClick={handleSwitchRole}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FACC15] px-4 py-3 text-sm font-semibold text-[#7F1D1D] hover:bg-yellow-400"
          >
            <ArrowRightLeft className="h-5 w-5" />
            Painel do funcionário
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/50 px-4 py-3 text-sm font-semibold text-white hover:bg-white/15"
          >
            <LogOut className="h-5 w-5" />
            Sair do sistema
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b-4 border-[#FACC15] bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-[#B91C1C]">
              Lanchonete Monteiro
            </h2>

            <p className="text-sm text-gray-500">
              Sistema de gerenciamento
            </p>
          </div>

          <span className="rounded-lg bg-[#FACC15] px-4 py-2 text-sm font-semibold text-[#7F1D1D]">
            Administrativo
          </span>
        </header>

        <main className="p-6">
          <Outlet />
        </main>

        <footer className="px-6 py-4 text-center text-xs text-gray-500">
          Lanchonete Monteiro — Sistema de Gerenciamento
        </footer>
      </div>
    </div>
  );
}
