"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Minus, Plus, Search, Trash2, UserPlus } from "lucide-react";
import { clientes } from "@/types/usuarios/clientes";
import { productos } from "@/types/productos";
import { metodoPagos } from "@/types/ajustes";

interface CartItem {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  cantidad: number;
}

export default function NuevaVentaPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [tipoComprobante, setTipoComprobante] = useState<"boleta" | "factura">(
    "boleta",
  );
  const [showNewClientModal, setShowNewClientModal] = useState(false);
  const [tipoDocumento, setTipoDocumento] = useState<
    "RUC" | "DNI" | "SIN DOCUMENTO"
  >("RUC");
  const [clientForm, setClientForm] = useState({
    documento: "",
    nombreLegal: "",
    direccion: "",
  });
  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
  const [selectedMetodoPago, setSelectedMetodoPago] = useState<string>("");
  const [fecha, setFecha] = useState<string>(new Date().toISOString().split("T")[0]);

  // Filter products based on search query
  const filteredProducts = searchQuery.trim()
    ? productos.filter((product) =>
        product.nombre.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  // Función para guardar la venta
  const handleSave = () => {
    if (!selectedClientId || !selectedMetodoPago || cartItems.length === 0) {
      alert("Por favor complete todos los campos requeridos");
      return;
    }

    const clienteSeleccionado = clientes.find((c) => c.id === selectedClientId);
    const metodoPagoSeleccionado = metodoPagos.find(
      (m) => m.id === Number(selectedMetodoPago)
    );

    if (!clienteSeleccionado || !metodoPagoSeleccionado) return;

    // Obtener ventas existentes
    const ventasGuardadas = JSON.parse(
      localStorage.getItem("ventas") || "[]"
    );
    const facturasGuardadas = JSON.parse(
      localStorage.getItem("facturas") || "[]"
    );

    // Crear nueva venta
    const nuevaVenta = {
      id: ventasGuardadas.length + 1,
      cliente: clienteSeleccionado.nombre,
      fecha: fecha,
      metodoPago: metodoPagoSeleccionado.nombre,
      total: total,
      items: cartItems,
    };

    // Guardar venta
    ventasGuardadas.push(nuevaVenta);
    localStorage.setItem("ventas", JSON.stringify(ventasGuardadas));

    // Si es factura, crear también el registro de factura
    if (tipoComprobante === "factura") {
      const nuevaFactura = {
        id: facturasGuardadas.length + 1,
        numero: `F${String(facturasGuardadas.length + 1).padStart(6, "0")}`,
        fecha: fecha,
        cliente: clienteSeleccionado.nombre,
        estado: "Pagada",
        monto: total,
      };

      facturasGuardadas.push(nuevaFactura);
      localStorage.setItem("facturas", JSON.stringify(facturasGuardadas));
    }

    alert("Venta guardada exitosamente");
    
    // Limpiar formulario
    setCartItems([]);
    setSelectedClientId(null);
    setSelectedMetodoPago("");
    setFecha(new Date().toISOString().split("T")[0]);
    setTipoComprobante("boleta");
  };

  // Add product to cart
  const addToCart = (product: (typeof productos)[0]) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, cantidad: 1 }];
    });
    setSearchQuery("");
    setShowDropdown(false);
  };

  // Remove product from cart
  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId),
    );
  };

  // Update quantity
  const updateQuantity = (productId: number, delta: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId
          ? { ...item, cantidad: Math.max(1, item.cantidad + delta) }
          : item,
      ),
    );
  };

  // Calculate totals (precio ya incluye IGV)
  const total = cartItems.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0,
  );
  const subtotal = total / 1.18;
  const impuestos = total - subtotal;

  return (
    <div className="flex h-[calc(100vh-100px)] flex-col gap-6 lg:flex-row">
      {/* Main Content Area */}
      <div className="flex flex-1 flex-col gap-4">
        {/* Search Bar with Dropdown */}
        <div className="flex gap-2 items-center">
          <Button size="icon" variant="outline">
            <Search className="h-4 w-4" />
          </Button>

          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Buscar producto"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowDropdown(e.target.value.trim().length > 0);
              }}
              onFocus={() => setShowDropdown(searchQuery.trim().length > 0)}
            />

            {/* Dropdown with filtered products */}
            {showDropdown && filteredProducts.length > 0 && (
              <Card className="absolute z-50 w-full mt-1 max-h-[300px] overflow-y-auto">
                <CardContent className="p-0">
                  {filteredProducts.map((product) => (
                    <button
                      key={product.id}
                      className="w-full px-4 py-3 text-left hover:bg-accent transition-colors border-b last:border-b-0"
                      onClick={() => addToCart(product)}
                    >
                      <div className="font-medium">{product.nombre}</div>
                      <div className="text-sm text-muted-foreground flex justify-between">
                        <span>{product.categoria}</span>
                        <span className="font-semibold">
                          ${product.precio.toFixed(2)}
                        </span>
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Cart Table */}
        <Card className="flex-1 bg-transparent rounded-none border-none shadow-none hover:shadow-none overflow-hidden flex flex-col">
          <CardContent className="p-0 flex-1 overflow-hidden flex flex-col">
            <div className="overflow-x-auto w-full">
              <div className="min-w-[800px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Producto</TableHead>
                      <TableHead className="text-center w-[150px]">
                        Cantidad
                      </TableHead>
                      <TableHead className="text-right w-[120px]">
                        Precio U.
                      </TableHead>
                      <TableHead className="text-center w-[120px]">
                        Impuesto
                      </TableHead>
                      <TableHead className="text-right w-[120px]">
                        Subtotal
                      </TableHead>
                      <TableHead className="text-right w-[150px]">
                        Total
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                </Table>
                <div className="overflow-y-auto max-h-[240px]">
                  <Table>
                    <TableBody >
                      {cartItems.length === 0 ? (
                        <TableRow>
                          <TableCell
                            colSpan={6}
                            className="text-center text-muted-foreground py-8"
                          >
                            No hay productos en el carrito
                          </TableCell>
                        </TableRow>
                      ) : (
                        cartItems.map((item) => {
                          const itemTotal = item.precio * item.cantidad;
                          const itemSubtotal = itemTotal / 1.18;

                          return (
                            <TableRow key={item.id} className="">
                              <TableCell className="w-[200px]">
                                <div className="font-medium">{item.nombre}</div>
                                <div className="text-xs text-muted-foreground">
                                  {item.categoria}
                                </div>
                              </TableCell>
                              <TableCell className="w-[150px]">
                                <div className="flex items-center justify-center gap-1">
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => updateQuantity(item.id, -1)}
                                  >
                                    <Minus className="h-3 w-3" />
                                  </Button>
                                  <span className="text-sm font-medium w-8 text-center">
                                    {item.cantidad}
                                  </span>
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => updateQuantity(item.id, 1)}
                                  >
                                    <Plus className="h-3 w-3" />
                                  </Button>
                                </div>
                              </TableCell>
                              <TableCell className="text-right w-[120px]">
                                ${item.precio.toFixed(2)}
                              </TableCell>
                              <TableCell className="text-center w-[120px]">
                                <span className="text-xs bg-secondary px-2 py-1 rounded whitespace-nowrap">
                                  IGV 18%
                                </span>
                              </TableCell>
                              <TableCell className="text-right w-[120px]">
                                ${itemSubtotal.toFixed(2)}
                              </TableCell>
                              <TableCell className="text-right w-[150px]">
                                <div className="flex items-center justify-end gap-2">
                                  <span className="font-medium">
                                    ${itemTotal.toFixed(2)}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                    onClick={() => removeFromCart(item.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Footer - Only show when there are items */}
        {cartItems.length > 0 && (
          <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
            <CardContent className="p-4">
              <div className="flex justify-end gap-8">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between gap-8">
                    <span className="text-muted-foreground">
                      Descuentos (-):
                    </span>
                    <span>S/ 0</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span>S/ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span className="text-muted-foreground">IGV:</span>
                    <span>S/ {impuestos.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between gap-8 text-lg font-bold">
                    <span>Total:</span>
                    <span>S/ {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Right Sidebar - Document Type and Actions */}
      <Card className="w-full lg:w-[350px] flex flex-col">
        <CardContent className="p-6 space-y-6">
          {/* Document Type Tabs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Total</h3>
            <div className="text-3xl font-bold mb-4">{total.toFixed(2)}</div>

            <Tabs className="w-full">
              <TabsList className="w-full">
                <TabsTrigger
                  active={tipoComprobante === "boleta"}
                  onClick={() => setTipoComprobante("boleta")}
                  className="flex-1"
                >
                  Boleta
                </TabsTrigger>
                <TabsTrigger
                  active={tipoComprobante === "factura"}
                  onClick={() => setTipoComprobante("factura")}
                  className="flex-1"
                >
                  Factura
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Client Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Cliente</label>
            <div className="flex gap-2">
              <select
                className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex items-center"
                value={selectedClientId || ""}
                onChange={(e) =>
                  setSelectedClientId(
                    e.target.value ? Number(e.target.value) : null,
                  )
                }
              >
                <option value="">Seleccionar cliente</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nombre}
                  </option>
                ))}
              </select>
              <Button size="icon" variant="outline">
                <Search className="h-4 w-4" />
              </Button>
            </div>
            <Button
              className="w-full justify-start text-primary bg-transparent hover:bg-transparent hover:font-bold"
              onClick={() => setShowNewClientModal(true)}
            >
              <UserPlus className="mr-2 h-4 w-4" />
              Nuevo cliente
            </Button>
          </div>

          {/* Sales Person and Date - Side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sales Person */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Método de Pago</label>
              <select 
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                value={selectedMetodoPago}
                onChange={(e) => setSelectedMetodoPago(e.target.value)}
              >
                <option value="">Seleccionar método</option>
                {metodoPagos
                  .filter((pago) => pago.estado === "Activo")
                  .map((pago) => (
                    <option key={pago.id} value={pago.id}>
                      {pago.nombre}
                    </option>
                  ))}
              </select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Fecha</label>
              <Input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-2 pt-4">
            <Button
              variant="outline"
              className="w-full"
              disabled={cartItems.length === 0}
              onClick={() => {
                setCartItems([]);
                setSelectedClientId(null);
                setSelectedMetodoPago("");
                setFecha(new Date().toISOString().split("T")[0]);
              }}
            >
              Cancelar
            </Button>
            <Button 
              className="w-full" 
              disabled={cartItems.length === 0 || !selectedClientId || !selectedMetodoPago}
              onClick={handleSave}
            >
              Guardar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* New Client Modal */}
      <Dialog open={showNewClientModal} onOpenChange={setShowNewClientModal}>
        <DialogContent onClose={() => setShowNewClientModal(false)}>
          <DialogHeader>
            <DialogTitle>Nuevo cliente</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Document Type Selector */}
            <div className="flex gap-2">
              <Button
                variant={tipoDocumento === "RUC" ? "default" : "outline"}
                onClick={() => setTipoDocumento("RUC")}
                className="flex-1"
              >
                RUC
                {tipoDocumento === "RUC" && <span className="ml-2">✓</span>}
              </Button>
              <Button
                variant={tipoDocumento === "DNI" ? "default" : "outline"}
                onClick={() => setTipoDocumento("DNI")}
                className="flex-1"
              >
                DNI
              </Button>
              <Button
                variant={
                  tipoDocumento === "SIN DOCUMENTO" ? "default" : "outline"
                }
                onClick={() => setTipoDocumento("SIN DOCUMENTO")}
                className="flex-1"
              >
                SIN DOCUMENTO
              </Button>
            </div>

            {/* Document Number */}
            {tipoDocumento !== "SIN DOCUMENTO" && (
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  N° de Documento <span className="text-destructive">*</span>
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ingrese el número de documento"
                    value={clientForm.documento}
                    onChange={(e) =>
                      setClientForm({
                        ...clientForm,
                        documento: e.target.value,
                      })
                    }
                    className="flex-1"
                  />
                  <Button className="gap-2">
                    SUNAT
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Legal Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Nombre legal <span className="text-destructive">*</span>
              </label>
              <Input
                placeholder="Ingrese el nombre legal"
                value={clientForm.nombreLegal}
                onChange={(e) =>
                  setClientForm({ ...clientForm, nombreLegal: e.target.value })
                }
              />
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Dirección</label>
              <Input
                placeholder="Ingrese la dirección"
                value={clientForm.direccion}
                onChange={(e) =>
                  setClientForm({ ...clientForm, direccion: e.target.value })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button
                variant="ghost"
                onClick={() => setShowNewClientModal(false)}
                className="flex-1 sm:flex-initial"
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  // Handle save logic here
                  console.log("Saving client:", clientForm);
                  setShowNewClientModal(false);
                  setClientForm({
                    documento: "",
                    nombreLegal: "",
                    direccion: "",
                  });
                }}
                className="flex-1 sm:flex-initial"
              >
                Guardar
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
