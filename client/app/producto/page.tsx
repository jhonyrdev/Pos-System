"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Search } from "lucide-react";
import { Suspense, useState, useEffect } from "react";
import { productos as productosData, categorias as categoriasData, Producto, Categoria } from "@/types/productos/index";

function ProductsContent() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "productos";
  
  const [productosList, setProductosList] = useState<Producto[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("productos");
      return saved ? JSON.parse(saved) : productosData;
    }
    return productosData;
  });

  const [categoriasList, setCategoriasList] = useState<Categoria[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("categorias");
      return saved ? JSON.parse(saved) : categoriasData;
    }
    return categoriasData;
  });
  
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [productForm, setProductForm] = useState({
    nombre: "",
    categoria: "",
    precio: "",
    stock: "",
  });
  const [categoryForm, setCategoryForm] = useState({
    nombre: "",
    descripcion: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("productos", JSON.stringify(productosList));
    }
  }, [productosList]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("categorias", JSON.stringify(categoriasList));
    }
  }, [categoriasList]);

  return (
    <div className="space-y-6">
      <Tabs className="space-y-4">
        <TabsList>
          <Link href="/producto?tab=productos">
            <TabsTrigger active={activeTab === "productos"}>
              Productos
            </TabsTrigger>
          </Link>
          <Link href="/producto?tab=categorias">
            <TabsTrigger active={activeTab === "categorias"}>
              Categorías
            </TabsTrigger>
          </Link>
          <Link href="/producto?tab=inventario">
            <TabsTrigger active={activeTab === "inventario"}>
              Inventario
            </TabsTrigger>
          </Link>
        </TabsList>

        {activeTab === "productos" && (
          <TabsContent className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-tight">Productos</h2>
              <Button onClick={() => setShowProductModal(true)}>
                <Plus className="mr-2 h-4 w-4" /> Agregar Producto
              </Button>
            </div>

            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar productos..." className="pl-8" />
            </div>

            <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Categoría</TableHead>
                      <TableHead>Precio</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosList.map((producto) => (
                      <TableRow key={producto.id}>
                        <TableCell className="font-medium">
                          {producto.nombre}
                        </TableCell>
                        <TableCell>{producto.categoria}</TableCell>
                        <TableCell>${producto.precio}</TableCell>
                        <TableCell>{producto.stock}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Editar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {activeTab === "categorias" && (
          <TabsContent className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold tracking-tight">Categorias</h2>
              <Button onClick={() => setShowCategoryModal(true)}>
                <Plus className="mr-2 h-4 w-4" /> Agregar Categoría
              </Button>
            </div>

            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar Categorias..." className="pl-8" />
            </div>

            <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Descripción</TableHead>
                      <TableHead className="text-right">Productos</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {categoriasList.map((categoria) => (
                      <TableRow key={categoria.id}>
                        <TableCell className="font-medium">
                          {categoria.nombre}
                        </TableCell>
                        <TableCell>{categoria.descripcion}</TableCell>
                        <TableCell className="text-right">
                          {categoria.productos}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {activeTab === "inventario" && (
          <TabsContent>
            <Card className="h-[400px] flex items-center justify-center border-dashed">
              <div className="text-center text-muted-foreground">
                <p className="text-lg font-medium">Gestión de Inventario</p>
                <p className="text-sm">Próximamente...</p>
              </div>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {/* Modal Agregar Producto */}
      <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
        <DialogContent onClose={() => setShowProductModal(false)}>
          <DialogHeader>
            <DialogTitle>Agregar Producto</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Nombre */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Nombre <span className="text-destructive">*</span>
              </label>
              <Input
                placeholder="Ingrese el nombre del producto"
                value={productForm.nombre}
                onChange={(e) =>
                  setProductForm({ ...productForm, nombre: e.target.value })
                }
              />
            </div>

            {/* Categoría */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Categoría <span className="text-destructive">*</span>
              </label>
              <select
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                value={productForm.categoria}
                onChange={(e) =>
                  setProductForm({ ...productForm, categoria: e.target.value })
                }
              >
                <option value="">Seleccionar categoría</option>
                {categoriasList.map((categoria) => (
                  <option key={categoria.id} value={categoria.nombre}>
                    {categoria.nombre}
                  </option>
                ))}
              </select>
            </div>

            {/* Precio */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Precio <span className="text-destructive">*</span>
              </label>
              <Input
                type="number"
                placeholder="0.00"
                value={productForm.precio}
                onChange={(e) =>
                  setProductForm({ ...productForm, precio: e.target.value })
                }
              />
            </div>

            {/* Stock */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Stock <span className="text-destructive">*</span>
              </label>
              <Input
                type="number"
                placeholder="0"
                value={productForm.stock}
                onChange={(e) =>
                  setProductForm({ ...productForm, stock: e.target.value })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button
                variant="ghost"
                onClick={() => setShowProductModal(false)}
                className="flex-1 sm:flex-initial"
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  const nuevoProducto: Producto = {
                    id: productosList.length + 1,
                    nombre: productForm.nombre,
                    categoria: productForm.categoria,
                    precio: parseFloat(productForm.precio),
                    stock: parseInt(productForm.stock),
                  };

                  setProductosList([...productosList, nuevoProducto]);
                  setShowProductModal(false);
                  setProductForm({
                    nombre: "",
                    categoria: "",
                    precio: "",
                    stock: "",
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

      {/* Modal Agregar Categoría */}
      <Dialog open={showCategoryModal} onOpenChange={setShowCategoryModal}>
        <DialogContent onClose={() => setShowCategoryModal(false)}>
          <DialogHeader>
            <DialogTitle>Agregar Categoría</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Nombre */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Nombre <span className="text-destructive">*</span>
              </label>
              <Input
                placeholder="Ingrese el nombre de la categoría"
                value={categoryForm.nombre}
                onChange={(e) =>
                  setCategoryForm({ ...categoryForm, nombre: e.target.value })
                }
              />
            </div>

            {/* Descripción */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Descripción <span className="text-destructive">*</span>
              </label>
              <Input
                placeholder="Ingrese la descripción"
                value={categoryForm.descripcion}
                onChange={(e) =>
                  setCategoryForm({
                    ...categoryForm,
                    descripcion: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button
                variant="ghost"
                onClick={() => setShowCategoryModal(false)}
                className="flex-1 sm:flex-initial"
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  const nuevaCategoria: Categoria = {
                    id: categoriasList.length + 1,
                    nombre: categoryForm.nombre,
                    descripcion: categoryForm.descripcion,
                    productos: 0,
                  };

                  setCategoriasList([...categoriasList, nuevaCategoria]);
                  setShowCategoryModal(false);
                  setCategoryForm({
                    nombre: "",
                    descripcion: "",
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

export default function ProductoPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
