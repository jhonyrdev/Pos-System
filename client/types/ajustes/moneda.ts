export interface Moneda {
  id: number;
  nombre: string;
  codigo: string;       
  simbolo: string;      
  tasaCambio: number;  
  principal: boolean;
  estado: "Activo" | "Inactivo";
}

export const monedas: Moneda[] = [
  {
    id: 1,
    nombre: "Córdoba",
    codigo: "NIO",
    simbolo: "C$",
    tasaCambio: 1.0,
    principal: true,
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Dólar",
    codigo: "USD",
    simbolo: "$",
    tasaCambio: 0.027,
    principal: false,
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Euro",
    codigo: "EUR",
    simbolo: "€",
    tasaCambio: 0.025,
    principal: false,
    estado: "Activo",
  },
];