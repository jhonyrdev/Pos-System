// tabs/pagos/PagosTable.tsx
"use client";

import { MetodoPago } from "@/types/ajustes";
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
  data: MetodoPago[];
  onDelete: (id: number) => void;
}

export default function PagosTable({ data, onDelete }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead className="text-right">Comisión (%)</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((p) => (
          <TableRow key={p.id}>
            <TableCell className="font-medium">{p.nombre}</TableCell>
            <TableCell>
              <span className="rounded-full bg-secondary px-2 py-1 text-xs">
                {p.tipo}
              </span>
            </TableCell>
            <TableCell className="text-right">
              {p.comision > 0 ? (
                <span className="text-orange-600 font-medium">
                  {p.comision}%
                </span>
              ) : (
                <span className="text-green-600 font-medium">0%</span>
              )}
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                {p.estado}
              </span>
            </TableCell>
            <TableCell className="text-right">
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={() => onDelete(p.id)}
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
