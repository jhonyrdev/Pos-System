// tabs/monedas/MonedaModal.tsx
"use client";

import { useState } from "react";
import { Moneda } from "@/types/ajustes";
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
  onCreate: (moneda: Moneda) => void;
}

export default function MonedaModal({
  open,
  onOpenChange,
  nextId,
  onCreate,
}: Props) {
  const [form, setForm] = useState({
    nombre: "",
    codigo: "",
    simbolo: "",
    tasaCambio: "",
    principal: false,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    onCreate({
      id: nextId,
      nombre: form.nombre,
      codigo: form.codigo.toUpperCase(),
      simbolo: form.simbolo,
      tasaCambio: parseFloat(form.tasaCambio),
      principal: form.principal,
      estado: "Activo",
    });

    setForm({
      nombre: "",
      codigo: "",
      simbolo: "",
      tasaCambio: "",
      principal: false,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar Moneda</DialogTitle>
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

          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Código (USD)"
              maxLength={3}
              value={form.codigo}
              onChange={(e) =>
                setForm({ ...form, codigo: e.target.value })
              }
              required
            />

            <Input
              placeholder="Símbolo ($)"
              maxLength={3}
              value={form.simbolo}
              onChange={(e) =>
                setForm({ ...form, simbolo: e.target.value })
              }
              required
            />
          </div>

          <Input
            type="number"
            step="0.0001"
            placeholder="Tasa de cambio"
            value={form.tasaCambio}
            onChange={(e) =>
              setForm({ ...form, tasaCambio: e.target.value })
            }
            required
          />

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.principal}
              onChange={(e) =>
                setForm({ ...form, principal: e.target.checked })
              }
            />
            Establecer como principal
          </label>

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
