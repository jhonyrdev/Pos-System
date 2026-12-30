"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye, Printer, Download } from "lucide-react";
import { Factura } from "@/types/venta/facturas";
import { useLocalStorageList } from "@/hooks/uselocalStorageList";

export default function FacturasTab() {
  const { list: facturas } = useLocalStorageList<Factura>("facturas", []);

  return (
    <Card className="bg-transparent border-none shadow-none">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>N° Factura</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Monto</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {facturas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No hay facturas registradas
                </TableCell>
              </TableRow>
            ) : (
              facturas.map((f) => (
                <TableRow key={f.id}>
                  <TableCell>{f.numero}</TableCell>
                  <TableCell>
                    {new Date(f.fecha).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{f.cliente}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        f.estado === "Pagada"
                          ? "bg-green-100 text-green-700"
                          : f.estado === "Pendiente"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {f.estado}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    S/ {f.monto.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="icon" variant="ghost"><Eye className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost"><Printer className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost"><Download className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
