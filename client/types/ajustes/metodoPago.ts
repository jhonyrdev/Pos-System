export interface MetodoPago {
  id: number;
  nombre: string;
  tipo: string;         
  comision: number;   
  estado: "Activo" | "Inactivo";
}

export const metodoPagos: MetodoPago[] = [
  {
    id: 1,
    nombre: "Efectivo",
    tipo: "Efectivo",
    comision: 0,
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Tarjeta Débito",
    tipo: "Tarjeta",
    comision: 2.5,
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Tarjeta Crédito",
    tipo: "Tarjeta",
    comision: 3.5,
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Yape",
    tipo: "Billetera Digital",
    comision: 1.5,
    estado: "Activo",
  },
];