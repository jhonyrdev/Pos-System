"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,

  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Building2,
  Edit,
  MapPin,
  Phone,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { sucursales as sucursalesData, Sucursal } from "@/types/sucursales";
import { usuarios } from "@/types/usuarios/usuarios";
import { useState, useEffect } from "react";

export default function SucursalPage() {
  const [sucursalesList, setSucursalesList] = useState<Sucursal[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sucursales");
      return saved ? JSON.parse(saved) : sucursalesData;
    }
    return sucursalesData;
  });
  const [selectedBranch, setSelectedBranch] = useState<Sucursal | null>(null);
  const [openAddSucursal, setOpenAddSucursal] = useState(false);
  const [sucursalForm, setSucursalForm] = useState({
    name: "",
    code: "",
    address: "",
    phone: "",
    manager: "",
    employees: "",
  });

  // Guardar en localStorage cuando cambia la lista
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sucursales", JSON.stringify(sucursalesList));
    }
  }, [sucursalesList]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Gestión de Sucursales
        </h2>
        <Button onClick={() => setOpenAddSucursal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Agregar Sucursal
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Sucursales
            </CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sucursalesList.length}</div>
            <p className="text-xs text-muted-foreground">Sucursales activas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Empleados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {sucursalesList.reduce((sum, b) => sum + b.employees, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              En todas las sucursales
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Ventas Totales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              $
              {sucursalesList
                .reduce((sum, b) => sum + b.sales, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>
      </div>

      {/* Branches Table */}
      <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
        <CardContent className="space-y-4 p-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar sucursales por nombre o código..."
              className="pl-10"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Código</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Dirección</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Encargado</TableHead>
                <TableHead className="text-right">Empleados</TableHead>
                <TableHead className="text-right">Ventas del Mes</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sucursalesList.map((branch) => (
                <TableRow 
                  key={branch.id}
                  onClick={() => setSelectedBranch(branch)}
                  className="cursor-pointer hover:bg-muted/50"
                >
                  <TableCell className="font-medium">
                    {branch.code}
                  </TableCell>
                  <TableCell className="font-medium">
                    {branch.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {branch.address}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {branch.phone}
                  </TableCell>
                  <TableCell>{branch.manager}</TableCell>
                  <TableCell className="text-right">
                    {branch.employees}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${branch.sales.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 text-xs font-medium">
                      {branch.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button 
                        size="icon" 
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Aquí iría la lógica de edición
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSucursalesList(sucursalesList.filter((s) => s.id !== branch.id));
                          if (selectedBranch?.id === branch.id) {
                            setSelectedBranch(null);
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Branch Details Cards */}
      {selectedBranch && (
        <div className="flex justify-center items-center">
          <Card className="hover:border-primary transition-colors w-full max-w-3xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">{selectedBranch.name}</CardTitle>
                  <CardDescription className="text-xs">
                    {selectedBranch.code}
                  </CardDescription>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedBranch(null)}
              >
                Cerrar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Contenido en una sola columna */}
            <div className="space-y-4">
              {/* Información de contacto */}
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span className="text-muted-foreground">
                    {selectedBranch.address}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {selectedBranch.phone}
                  </span>
                </div>
              </div>

              {/* Detalles */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Encargado:</span>
                  <span className="font-medium">{selectedBranch.manager}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Empleados:</span>
                  <span className="font-medium">{selectedBranch.employees}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Ventas:</span>
                  <span className="font-medium text-green-600">
                    ${selectedBranch.sales.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        </div>
      )}

      {/* Modal Agregar Sucursal */}
      <Dialog open={openAddSucursal} onOpenChange={setOpenAddSucursal}>
        <DialogContent onClose={() => setOpenAddSucursal(false)}>
          <DialogHeader>
            <DialogTitle>Agregar Sucursal</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              
              const nuevaSucursal: Sucursal = {
                id: sucursalesList.length + 1,
                name: sucursalForm.name,
                code: sucursalForm.code.toUpperCase(),
                address: sucursalForm.address,
                phone: sucursalForm.phone,
                manager: sucursalForm.manager,
                status: "Activa", // Estado por defecto
                employees: parseInt(sucursalForm.employees) || 0,
                sales: 0, // Ventas por defecto
              };

              // Agregar a la lista (se guardará automáticamente en localStorage por useEffect)
              setSucursalesList([...sucursalesList, nuevaSucursal]);
              
              // Cerrar modal y limpiar formulario
              setOpenAddSucursal(false);
              setSucursalForm({
                name: "",
                code: "",
                address: "",
                phone: "",
                manager: "",
                employees: "",
              });
            }}
            className="space-y-4 py-4"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Nombre <span className="text-destructive">*</span>
              </label>
              <Input
                required
                value={sucursalForm.name}
                onChange={(e) =>
                  setSucursalForm({ ...sucursalForm, name: e.target.value })
                }
                placeholder="Ej: Sucursal Centro"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Código <span className="text-destructive">*</span>
              </label>
              <Input
                required
                value={sucursalForm.code}
                onChange={(e) =>
                  setSucursalForm({ ...sucursalForm, code: e.target.value.toUpperCase() })
                }
                placeholder="SUC-001"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Dirección <span className="text-destructive">*</span>
              </label>
              <Input
                required
                value={sucursalForm.address}
                onChange={(e) =>
                  setSucursalForm({ ...sucursalForm, address: e.target.value })
                }
                placeholder="Av. Principal 123, Ciudad"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Teléfono <span className="text-destructive">*</span>
              </label>
              <Input
                required
                type="tel"
                value={sucursalForm.phone}
                onChange={(e) =>
                  setSucursalForm({ ...sucursalForm, phone: e.target.value })
                }
                placeholder="+505 2222-3333"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Encargado <span className="text-destructive">*</span>
              </label>
              <select
                required
                value={sucursalForm.manager}
                onChange={(e) =>
                  setSucursalForm({ ...sucursalForm, manager: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar encargado</option>
                {usuarios.map((usuario) => (
                  <option key={usuario.id} value={usuario.name}>
                    {usuario.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Número de Empleados <span className="text-destructive">*</span>
              </label>
              <Input
                required
                type="number"
                min="0"
                value={sucursalForm.employees}
                onChange={(e) =>
                  setSucursalForm({ ...sucursalForm, employees: e.target.value })
                }
                placeholder="0"
              />
            </div>

            <DialogFooter>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpenAddSucursal(false)}
                  className="flex-1 sm:flex-initial"
                >
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 sm:flex-initial">
                  Guardar
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
