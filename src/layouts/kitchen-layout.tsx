
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  ChefHat,
  ClipboardList,
  ShieldCheck,
  Utensils,
  LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { logout } from "@/auth/auth";

export function KitchenLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  function handleAdmin() {
    logout();
    navigate("/login?role=admin", { replace: true });
  }

  function handleEmployee() {
    logout();
    navigate("/login?role=employee", { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      {/* Cabeçalho */}

      <header className="border-b-4 border-[#FACC15] bg-[#B91C1C] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">

          <div className="flex items-center gap-3">
            <ChefHat className="h-12 w-12 text-[#FACC15]" />

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest">
                Lanchonete
              </p>

              <h1 className="text-2xl font-bold text-[#FACC15]">
                MONTEIRO
              </h1>

              <p className="text-xs text-white/80">
                Painel da cozinha
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              className="bg-[#FACC15] text-[#7F1D1D] hover:bg-yellow-400"
              onClick={handleAdmin}
            >
              <ShieldCheck className="h-4 w-4" />
              Administrador
            </Button>

            <Button
              className="bg-[#FACC15] text-[#7F1D1D] hover:bg-yellow-400"
              onClick={handleEmployee}
            >
              <Utensils className="h-4 w-4" />
              Funcionário
            </Button>

            <Button
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>

        {/* Navegação */}

        <nav className="mx-auto flex max-w-7xl gap-2 px-6 pb-4">
          <NavLink
            to="/kitchen/orders"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-[#FACC15] text-[#7F1D1D]"
                  : "text-white hover:bg-white/10"
              )
            }
          >
            <ClipboardList className="h-5 w-5" />
            Pedidos da cozinha
          </NavLink>
        </nav>
      </header>

      {/* Conteúdo */}

      <main className="mx-auto w-full max-w-7xl flex-1 p-6">
        <Outlet />
      </main>

      {/* Rodapé */}

      <footer className="border-t bg-white p-4 text-center text-xs text-gray-500">
        Lanchonete Monteiro — Painel da cozinha
      </footer>
    </div>
  );
}
