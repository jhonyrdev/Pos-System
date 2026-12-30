import { Usuario, usuarios } from "./usuarios/usuarios";
import { productos, Producto } from "./productos/productos";

export type TipoMovimiento = "Entrada" | "Salida";

export interface Movimiento {
  id: number;
  producto: Producto;
  tipo: TipoMovimiento;
  cantidad: number;        
  fecha: string;
  motivo: string;
  usuario: Usuario;
}

export const movimientos: Movimiento[] = [
  {
    id: 1,
    producto: productos[0], 
    tipo: "Entrada",
    cantidad: 50,
    fecha: "2024-01-27 10:30",
    motivo: "Compra a proveedor",
    usuario: usuarios[0], 
  },
  {
    id: 2,
    producto: productos[1], 
    tipo: "Salida",
    cantidad: 20,
    fecha: "2024-01-27 09:15",
    motivo: "Venta mostrador",
    usuario: usuarios[1], 
  },
  {
    id: 3,
    producto: productos[0],
    tipo: "Entrada",
    cantidad: 30,
    fecha: "2024-01-26 14:45",
    motivo: "Compra a proveedor",
    usuario: usuarios[0],
  },
  {
    id: 4,
    producto: productos[1],
    tipo: "Salida",
    cantidad: 5,
    fecha: "2024-01-26 11:20",
    motivo: "Venta mostrador",
    usuario: usuarios[2],
  },
];