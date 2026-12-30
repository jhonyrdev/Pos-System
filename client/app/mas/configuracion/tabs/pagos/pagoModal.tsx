// tabs/pagos/MetodoPagoModal.tsx
"use client";

import { useState } from "react";
import { MetodoPago } from "@/types/ajustes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  nextId: number;
  onCreate: (pago: MetodoPago) => void;
}

export default function MetodoPagoModal({
  open,
  onOpenChange,
  nextId,
  onCreate,
}: Props) {
  const [form, setForm] = useState({
    nombre: "",
    tipo: "",
    comision: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    onCreate({
      id: nextId,
      nombre: form.nombre,
      tipo: form.tipo,
      comision: parseFloat(form.comision),
      estado: "Activo",
    });

    setForm({ nombre: "", tipo: "", comision: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar Método de Pago</DialogTitle>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <Input
            placeholder="Nombre"
            value={form.nombre}
            onChange={(e) =>
              setForm({ ...form, nombre: e.target.value })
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
            <option value="Efectivo">Efectivo</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Billetera Digital">Billetera Digital</option>
          </select>

          <Input
            type="number"
            min="0"
            max="100"
            step="0.01"
            placeholder="Comisión (%)"
            value={form.comision}
            onChange={(e) =>
              setForm({ ...form, comision: e.target.value })
            }
            required
          />

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
