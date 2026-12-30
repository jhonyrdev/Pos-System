export interface Sucursal {
  id: number;
  name: string;
  code: string;
  address: string;
  phone: string;
  manager: string;
  status: "Activa" | "Inactiva";
  employees: number;
  sales: number;        
}

export const sucursales: Sucursal[] = [
  {
    id: 1,
    name: "Sucursal Principal",
    code: "SUC-001",
    address: "Av. Principal 123, Ciudad",
    phone: "+505 2222-3333",
    manager: "Admin",
    status: "Activa",
    employees: 8,
    sales: 125000.5,
  },
  {
    id: 2,
    name: "Sucursal Centro",
    code: "SUC-002",
    address: "Calle Central 456, Ciudad",
    phone: "+505 2222-4444",
    manager: "Vendedor 1",
    status: "Activa",
    employees: 6,
    sales: 85000.25,
  },
  {
    id: 3,
    name: "Sucursal Norte",
    code: "SUC-003",
    address: "Barrio Norte 789, Ciudad",
    phone: "+505 2222-5555",
    manager: "Vendedor 2",
    status: "Activa",
    employees: 5,
    sales: 62000.0,
  },
];
