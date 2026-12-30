"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Impuesto } from "@/types/ajustes";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreate: (impuesto: Impuesto) => void;
  nextId: number;
}

export default function ImpuestoModal({
  open,
  onOpenChange,
  onCreate,
  nextId,
}: Props) {
  const [form, setForm] = useState({
    nombre: "",
    porcentaje: "",
    tipo: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onCreate({
      id: nextId,
      nombre: form.nombre,
      porcentaje: parseFloat(form.porcentaje),
      tipo: form.tipo,
      estado: "Activo",
    });

    setForm({ nombre: "", porcentaje: "", tipo: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar Impuesto</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <Input
            placeholder="Nombre"
            value={form.nombre}
            onChange={(e) =>
              setForm({ ...form, nombre: e.target.value })
            }
            required
          />

          <Input
            type="number"
            placeholder="Porcentaje"
            value={form.porcentaje}
            onChange={(e) =>
              setForm({ ...form, porcentaje: e.target.value })
            }
            required
          />

          <select
            required
            value={form.tipo}
            onChange={(e) =>
              setForm({ ...form, tipo: e.target.value })
            }
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option value="">Seleccionar tipo</option>
            <option value="Venta">Venta</option>
            <option value="Especial">Especial</option>
            <option value="Compra">Compra</option>
          </select>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
