export interface Impuesto {
  id: number;
  nombre: string;
  porcentaje: number;
  tipo: string;         
  estado: "Activo" | "Inactivo";
}

export const impuestos: Impuesto[] = [
  { id: 1, nombre: "IVA", porcentaje: 15, tipo: "Venta", estado: "Activo" },
  { id: 2, nombre: "ISC", porcentaje: 10, tipo: "Especial", estado: "Activo" },
  { id: 3, nombre: "Exento", porcentaje: 0, tipo: "Venta", estado: "Activo" },
];