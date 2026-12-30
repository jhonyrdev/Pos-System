import { Rol, roles } from "./roles";

export interface Usuario {
  id: number;
  name: string;
  email: string;
  role: Rol; 
  status: "Activo" | "Inactivo";     
  lastLogin: string;                  
}

export const usuarios: Usuario[] = [
  {
    id: 1,
    name: "Admin",
    email: "admin@pos.com",
    role: roles[0],
    status: "Activo",
    lastLogin: "2024-01-27 10:30",
  },
  {
    id: 2,
    name: "Vendedor 1",
    email: "vendedor1@pos.com",
    role: roles[1],
    status: "Activo",
    lastLogin: "2024-01-27 09:15",
  },
  {
    id: 3,
    name: "Vendedor 2",
    email: "vendedor2@pos.com",
    role: roles[1],
    status: "Activo",
    lastLogin: "2024-01-26 14:45",
  },
];
