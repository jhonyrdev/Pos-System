// tabs/monedas/MonedasTable.tsx
"use client";

import { Moneda } from "@/types/ajustes";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface Props {
  data: Moneda[];
  onDelete: (id: number) => void;
}

export default function MonedasTable({ data, onDelete }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Código</TableHead>
          <TableHead>Símbolo</TableHead>
          <TableHead className="text-right">Tasa</TableHead>
          <TableHead>Principal</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((m) => (
          <TableRow key={m.id}>
            <TableCell className="font-medium">{m.nombre}</TableCell>
            <TableCell>{m.codigo}</TableCell>
            <TableCell className="font-semibold">{m.simbolo}</TableCell>
            <TableCell className="text-right">
              {m.tasaCambio.toFixed(2)}
            </TableCell>
            <TableCell>
              {m.principal ? (
                <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs text-yellow-700">
                  Principal
                </span>
              ) : (
                <span className="text-muted-foreground text-xs">-</span>
              )}
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                {m.estado}
              </span>
            </TableCell>
            <TableCell className="text-right">
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={() => onDelete(m.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
