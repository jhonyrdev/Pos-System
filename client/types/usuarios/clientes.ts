// types/clientes.ts
export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  compras: number;
}

export const clientes: Cliente[] = [
  { id: 1, nombre: "Juan Pérez", email: "juan@email.com", telefono: "+51 987 654 321", compras: 5 },
  { id: 2, nombre: "María López", email: "maria@email.com", telefono: "+51 912 345 678", compras: 12 },
  { id: 3, nombre: "Carlos Gómez", email: "carlos@email.com", telefono: "+51 998 111 222", compras: 3 },
];
