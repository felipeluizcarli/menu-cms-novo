
export type UserRole = "admin" | "employee" | "kitchen";

const passwords: Record<UserRole, string> = {
  admin: "1234",
  employee: "321",
  kitchen: "456",
};

export function login(
  role: UserRole,
  password: string
): boolean {
  if (passwords[role] !== password) {
    return false;
  }

  sessionStorage.setItem("userRole", role);

  return true;
}

export function getUserRole(): UserRole | null {
  return sessionStorage.getItem("userRole") as UserRole | null;
}

export function logout() {
  sessionStorage.removeItem("userRole");
}
