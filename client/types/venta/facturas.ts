export interface Factura {
  id: number;
  numero: string;
  fecha: string;
  cliente: string;
  estado: "Pagada" | "Pendiente" | "Anulada";
  monto: number;
}
