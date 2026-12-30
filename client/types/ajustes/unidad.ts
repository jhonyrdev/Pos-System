export interface Unidad {
  id: number;
  nombre: string;
  abreviatura: string;
  tipo: string;     
  estado: "Activo" | "Inactivo";
}

export const unidades: Unidad[] = [
  {
    id: 1,
    nombre: "Unidad",
    abreviatura: "UN",
    tipo: "Cantidad",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Kilogramo",
    abreviatura: "KG",
    tipo: "Peso",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Litro",
    abreviatura: "L",
    tipo: "Volumen",
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Metro",
    abreviatura: "M",
    tipo: "Longitud",
    estado: "Activo",
  },
  {
    id: 5,
    nombre: "Caja",
    abreviatura: "CJ",
    tipo: "Empaque",
    estado: "Activo",
  },
];