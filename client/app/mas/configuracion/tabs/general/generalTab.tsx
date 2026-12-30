"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Save, Settings, Bell, Globe } from "lucide-react";

export default function GeneralTab() {
  const [form, setForm] = useState({
    nombre: "Mi Tienda POS",
    nit: "12345678-9",
    telefono: "+505 2222-3333",
    email: "contacto@mitienda.com",
    direccion: "Av. Principal 123, Ciudad, País",
    idioma: "Español",
    pais: "Nicaragua",
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSave = () => {
    console.log("Guardar configuración:", form);
    // Aquí podrías guardar en API o localStorage
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Configuración</h2>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Guardar Cambios
        </Button>
      </div>

      <div className="grid gap-6">
        {/* General */}
        <CardSection
          icon={<Settings className="h-5 w-5 text-primary" />}
          title="Configuración General"
          fields={[
            { label: "Nombre del Negocio", key: "nombre" },
            { label: "NIT/RUC", key: "nit" },
            { label: "Teléfono", key: "telefono" },
            { label: "Email", key: "email" },
            { label: "Dirección", key: "direccion", full: true },
          ]}
          form={form}
          onChange={handleChange}
        />

        {/* Notificaciones */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <CardTitle>Notificaciones</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            {[
              { title: "Stock Bajo", desc: "Alertas cuando productos alcancen el stock mínimo", active: true },
              { title: "Ventas Diarias", desc: "Resumen de ventas al final del día", active: true },
              { title: "Productos por Vencer", desc: "Notificar productos próximos a expirar", active: false },
            ].map((n) => (
              <div key={n.title} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-sm text-muted-foreground">{n.desc}</p>
                </div>
                <Button variant={n.active ? "outline" : "ghost"} size="sm" className={n.active ? "" : "text-muted-foreground"}>
                  {n.active ? "Activado" : "Desactivado"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Regional */}
        <CardSection
          icon={<Globe className="h-5 w-5 text-primary" />}
          title="Configuración Regional"
          fields={[
            { label: "Idioma del Sistema", key: "idioma" },
            { label: "País", key: "pais" },
          ]}
          form={form}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

interface CardSectionProps {
  icon: React.ReactNode;
  title: string;
  fields: { label: string; key: string; full?: boolean }[];
  form: Record<string, string>;
  onChange: (key: string, value: string) => void;
}

function CardSection({ icon, title, fields, form, onChange }: CardSectionProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">{icon}</div>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        <div className={`grid gap-4 ${fields.some(f => f.full) ? "md:grid-cols-2" : "md:grid-cols-2"}`}>
          {fields.map((f) => (
            <div key={f.key} className="space-y-2 md:col-span-1">
              <label className="text-sm font-medium">{f.label}</label>
              <Input
                value={form[f.key]}
                onChange={(e) => onChange(f.key, e.target.value)}
                className={f.full ? "md:col-span-2" : ""}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
