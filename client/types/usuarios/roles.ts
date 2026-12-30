export interface Rol {
  name: "Administrador" | "Supervisor" | "Vendedor" | "Cajero";
  users: number;            
  permissions: string;      
}

// Array de roles tipado
export const roles: Rol[] = [
  { name: "Administrador", users: 1, permissions: "Acceso completo" },
  { name: "Supervisor", users: 2, permissions: "Gestión de ventas y reportes" },
  { name: "Vendedor", users: 0, permissions: "Ventas y productos" },
  { name: "Cajero", users: 0, permissions: "Solo ventas" },
];