"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { Impuesto } from "@/types/ajustes";

interface Props {
  data: Impuesto[];
  onDelete: (id: number) => void;
}

export default function ImpuestosTable({ data, onDelete }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Porcentaje</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((impuesto) => (
          <TableRow key={impuesto.id}>
            <TableCell className="font-medium">{impuesto.nombre}</TableCell>
            <TableCell>{impuesto.porcentaje}%</TableCell>
            <TableCell>
              <span className="rounded-full bg-secondary px-2 py-1 text-xs">
                {impuesto.tipo}
              </span>
            </TableCell>
            <TableCell>
              <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                {impuesto.estado}
              </span>
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-2">
                <Button size="icon" variant="ghost">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => onDelete(impuesto.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
