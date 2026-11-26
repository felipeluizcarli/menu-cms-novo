
import { useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  Store,
  ShieldCheck,
  Utensils,
  ChefHat,
  LogIn,
  Eye,
  EyeOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

import { login } from "@/auth/auth";
import type { UserRole } from "@/auth/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const selectedRole = searchParams.get("role");

  const [role, setRole] = useState<UserRole>(
    selectedRole === "admin"
      ? "admin"
      : selectedRole === "kitchen"
        ? "kitchen"
        : "employee"
  );

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin() {
    if (!login(role, password)) {
      setError("Senha incorreta. Tente novamente.");
      return;
    }

    navigate(`/${role}`, { replace: true });
  }

  function selectRole(selectedRole: UserRole) {
    setRole(selectedRole);
    setPassword("");
    setShowPassword(false);
    setError("");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border bg-white shadow-lg">

        <header className="border-b-4 border-[#FACC15] bg-[#B91C1C] p-8 text-center text-white">
          <Store className="mx-auto mb-3 h-14 w-14 text-[#FACC15]" />

          <h1 className="text-sm font-semibold uppercase tracking-widest">
            Lanchonete
          </h1>

          <h2 className="text-4xl font-bold text-[#FACC15]">
            MONTEIRO
          </h2>

          <p className="mt-2 text-sm text-white/80">
            Sistema de gerenciamento
          </p>
        </header>

        <form
          className="space-y-5 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            handleLogin();
          }}
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#B91C1C]">
              Bem-vindo!
            </h2>

            <p className="text-sm text-gray-500">
              Selecione seu perfil para continuar.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => selectRole("admin")}
              className={cn(
                "flex flex-col items-center gap-3 rounded-xl border p-4",
                role === "admin"
                  ? "border-[#B91C1C] bg-yellow-50"
                  : "hover:bg-gray-50"
              )}
            >
              <ShieldCheck className="h-8 w-8 text-[#B91C1C]" />

              <span className="text-sm font-semibold">
                Administrador
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectRole("employee")}
              className={cn(
                "flex flex-col items-center gap-3 rounded-xl border p-4",
                role === "employee"
                  ? "border-[#B91C1C] bg-yellow-50"
                  : "hover:bg-gray-50"
              )}
            >
              <Utensils className="h-8 w-8 text-[#B91C1C]" />

              <span className="text-sm font-semibold">
                Funcionário
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectRole("kitchen")}
              className={cn(
                "flex flex-col items-center gap-3 rounded-xl border p-4",
                role === "kitchen"
                  ? "border-[#B91C1C] bg-yellow-50"
                  : "hover:bg-gray-50"
              )}
            >
              <ChefHat className="h-8 w-8 text-[#B91C1C]" />

              <span className="text-sm font-semibold">
                Cozinheiro
              </span>
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">
              Senha de acesso
            </Label>

            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                value={password}
                required
                className="pr-10"
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
              />

              <button
                type="button"
                aria-label={
                  showPassword
                    ? "Ocultar senha"
                    : "Mostrar senha"
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {error && (
              <p className="text-sm font-medium text-destructive">
                {error}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={!password.trim()}
          >
            <LogIn className="h-5 w-5" />
            Entrar no sistema
          </Button>

          <p className="text-center text-xs text-gray-500">
            Lanchonete Monteiro — Sistema de Gerenciamento
          </p>
        </form>
      </div>
    </div>
  );
}
