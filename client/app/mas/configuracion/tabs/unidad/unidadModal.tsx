"use client";

import { useState } from "react";
import { Unidad } from "@/types/ajustes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function UnidadModal({
  open,
  onOpenChange,
  nextId,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  nextId: number;
  onCreate: (unidad: Unidad) => void;
}) {
  const [form, setForm] = useState({
    nombre: "",
    abreviatura: "",
    tipo: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    onCreate({
      id: nextId,
      nombre: form.nombre,
      abreviatura: form.abreviatura.toUpperCase(),
      tipo: form.tipo,
      estado: "Activo",
    });

    setForm({ nombre: "", abreviatura: "", tipo: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Agregar Unidad</DialogTitle>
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

          <Input
            placeholder="Abreviatura"
            value={form.abreviatura}
            onChange={(e) =>
              setForm({ ...form, abreviatura: e.target.value })
            }
            required
          />

          <select
            required
            value={form.tipo}
            onChange={(e) =>
              setForm({ ...form, tipo: e.target.value })
            }
            className="w-full rounded-md border px-3 py-2"
          >
            <option value="">Tipo</option>
            <option value="Cantidad">Cantidad</option>
            <option value="Peso">Peso</option>
            <option value="Volumen">Volumen</option>
          </select>

          <DialogFooter>
            <Button variant="ghost" type="button" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
