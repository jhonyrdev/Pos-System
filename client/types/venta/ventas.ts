import { MetodoPago} from "../ajustes";

export interface Venta {
  id: number;
  cliente: string;
  fecha: string; 
  metodoPago: MetodoPago["nombre"];
  total: number;
}
