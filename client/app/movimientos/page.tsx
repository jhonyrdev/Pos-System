"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUp, Package } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { movimientos as movimientosData, Movimiento } from "@/types/movimientos";
import { productos } from "@/types/productos/productos";
import { usuarios} from "@/types/usuarios/usuarios";
import { useState, useEffect } from "react";

export default function MovimientosPage() {
  const [movimientosList, setMovimientosList] = useState<Movimiento[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("movimientos");
      return saved ? JSON.parse(saved) : movimientosData;
    }
    return movimientosData;
  });
  
  const [openEntrada, setOpenEntrada] = useState(false);
  const [openSalida, setOpenSalida] = useState(false);
  const [formData, setFormData] = useState({
    productoId: "",
    cantidad: "",
    motivo: "",
    usuarioId: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("movimientos", JSON.stringify(movimientosList));
    }
  }, [movimientosList]);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Movimientos de Stock
        </h2>
        <div className="flex gap-2">
          <Button onClick={() => setOpenEntrada(true)}>
            <ArrowDown className="mr-2 h-4 w-4" />
            Entrada
          </Button>
          <Button variant="outline" onClick={() => setOpenSalida(true)}>
            <ArrowUp className="mr-2 h-4 w-4" />
            Salida
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Entradas Hoy</CardTitle>
            <ArrowDown className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">105</div>
            <p className="text-xs text-muted-foreground">
              Productos ingresados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Salidas Hoy</CardTitle>
            <ArrowUp className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">35</div>
            <p className="text-xs text-muted-foreground">
              Productos vendidos/retirados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Stock Total</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,234</div>
            <p className="text-xs text-muted-foreground">
              Productos en inventario
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Movements History */}
      <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-right">Cantidad</TableHead>
                <TableHead>Fecha y Hora</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>Usuario</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {movimientosList.map((movement) => (
                <TableRow key={movement.id}>
                  {/* Producto */}
                  <TableCell className="font-medium">
                    {movement.producto.nombre}
                  </TableCell>

                  {/* Tipo */}
                  <TableCell>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                        movement.tipo === "Entrada"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {movement.tipo === "Entrada" ? (
                        <ArrowDown className="h-3 w-3" />
                      ) : (
                        <ArrowUp className="h-3 w-3" />
                      )}
                      {movement.tipo}
                    </span>
                  </TableCell>

                  {/* Cantidad */}
                  <TableCell
                    className={`text-right font-medium ${
                      movement.tipo === "Entrada"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {movement.tipo === "Entrada" ? "+" : "-"}
                    {movement.cantidad}
                  </TableCell>

                  {/* Fecha */}
                  <TableCell>{movement.fecha}</TableCell>

                  {/* Motivo */}
                  <TableCell className="text-muted-foreground">
                    {movement.motivo}
                  </TableCell>

                  {/* Usuario */}
                  <TableCell className="text-muted-foreground">
                    {movement.usuario.name}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-muted-foreground">
              Mostrando 1-{movimientosList.length} de {movimientosList.length}{" "}
              movimientos
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="outline" size="sm" disabled>
                Siguiente
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal Entrada */}
      <Dialog open={openEntrada} onOpenChange={setOpenEntrada}>
        <DialogContent onClose={() => setOpenEntrada(false)}>
          <DialogHeader>
            <DialogTitle>Nueva Entrada de Stock</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              
              const productoSeleccionado = productos.find(p => p.id === parseInt(formData.productoId));
              const usuarioSeleccionado = usuarios.find(u => u.id === parseInt(formData.usuarioId));
              
              if (!productoSeleccionado || !usuarioSeleccionado) return;

              const nuevoMovimiento: Movimiento = {
                id: movimientosList.length + 1,
                producto: productoSeleccionado,
                tipo: "Entrada",
                cantidad: parseInt(formData.cantidad),
                fecha: new Date().toLocaleString("es-ES", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                motivo: formData.motivo,
                usuario: usuarioSeleccionado,
              };

              setMovimientosList([nuevoMovimiento, ...movimientosList]);
              setOpenEntrada(false);
              setFormData({
                productoId: "",
                cantidad: "",
                motivo: "",
                usuarioId: "",
              });
            }}
            className="space-y-4 py-4"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Producto <span className="text-destructive">*</span>
              </label>
              <select
                required
                value={formData.productoId}
                onChange={(e) =>
                  setFormData({ ...formData, productoId: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar producto</option>
                {productos.map((producto) => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre} - Stock actual: {producto.stock}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Cantidad <span className="text-destructive">*</span>
              </label>
              <Input
                type="number"
                required
                min="1"
                value={formData.cantidad}
                onChange={(e) =>
                  setFormData({ ...formData, cantidad: e.target.value })
                }
                placeholder="Cantidad a ingresar"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Motivo <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                required
                value={formData.motivo}
                onChange={(e) =>
                  setFormData({ ...formData, motivo: e.target.value })
                }
                placeholder="Ej: Compra a proveedor"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Usuario <span className="text-destructive">*</span>
              </label>
              <select
                required
                value={formData.usuarioId}
                onChange={(e) =>
                  setFormData({ ...formData, usuarioId: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar usuario</option>
                {usuarios.map((usuario) => (
                  <option key={usuario.id} value={usuario.id}>
                    {usuario.name}
                  </option>
                ))}
              </select>
            </div>

            <DialogFooter>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpenEntrada(false)}
                  className="flex-1 sm:flex-initial"
                >
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 sm:flex-initial">
                  Registrar Entrada
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal Salida */}
      <Dialog open={openSalida} onOpenChange={setOpenSalida}>
        <DialogContent onClose={() => setOpenSalida(false)}>
          <DialogHeader>
            <DialogTitle>Nueva Salida de Stock</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              
              const productoSeleccionado = productos.find(p => p.id === parseInt(formData.productoId));
              const usuarioSeleccionado = usuarios.find(u => u.id === parseInt(formData.usuarioId));
              
              if (!productoSeleccionado || !usuarioSeleccionado) return;

              const nuevoMovimiento: Movimiento = {
                id: movimientosList.length + 1,
                producto: productoSeleccionado,
                tipo: "Salida",
                cantidad: parseInt(formData.cantidad),
                fecha: new Date().toLocaleString("es-ES", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                motivo: formData.motivo,
                usuario: usuarioSeleccionado,
              };

              setMovimientosList([nuevoMovimiento, ...movimientosList]);
              setOpenSalida(false);
              setFormData({
                productoId: "",
                cantidad: "",
                motivo: "",
                usuarioId: "",
              });
            }}
            className="space-y-4 py-4"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Producto <span className="text-destructive">*</span>
              </label>
              <select
                required
                value={formData.productoId}
                onChange={(e) =>
                  setFormData({ ...formData, productoId: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar producto</option>
                {productos.map((producto) => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre} - Stock actual: {producto.stock}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Cantidad <span className="text-destructive">*</span>
              </label>
              <Input
                type="number"
                required
                min="1"
                value={formData.cantidad}
                onChange={(e) =>
                  setFormData({ ...formData, cantidad: e.target.value })
                }
                placeholder="Cantidad a retirar"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Motivo <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                required
                value={formData.motivo}
                onChange={(e) =>
                  setFormData({ ...formData, motivo: e.target.value })
                }
                placeholder="Ej: Venta mostrador, Devolución"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Usuario <span className="text-destructive">*</span>
              </label>
              <select
                required
                value={formData.usuarioId}
                onChange={(e) =>
                  setFormData({ ...formData, usuarioId: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar usuario</option>
                {usuarios.map((usuario) => (
                  <option key={usuario.id} value={usuario.id}>
                    {usuario.name}
                  </option>
                ))}
              </select>
            </div>

            <DialogFooter>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpenSalida(false)}
                  className="flex-1 sm:flex-initial"
                >
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1 sm:flex-initial">
                  Registrar Salida
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
