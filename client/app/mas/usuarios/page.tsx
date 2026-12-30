"use client";

import {
  Card,
  CardContent,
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
import { Edit, Plus, Search, Trash2, UserCheck } from "lucide-react";
import { roles, usuarios as usuariosData, Usuario } from "@/types/usuarios/index";
import { useState, useEffect } from "react";

export default function UsuariosPage() {
  const [usuariosList, setUsuariosList] = useState<Usuario[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("usuarios");
      return saved ? JSON.parse(saved) : usuariosData;
    }
    return usuariosData;
  });
  const [openAddUsuario, setOpenAddUsuario] = useState(false);
  const [usuarioForm, setUsuarioForm] = useState({
    name: "",
    email: "",
    role: "" as "Administrador" | "Supervisor" | "Vendedor" | "Cajero" | "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("usuarios", JSON.stringify(usuariosList));
    }
  }, [usuariosList]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Gestión de Usuarios
        </h2>
        <Button onClick={() => setOpenAddUsuario(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Agregar Usuario
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Usuarios
            </CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{usuariosList.length}</div>
            <p className="text-xs text-muted-foreground">
              Usuarios registrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {usuariosList.filter((u) => u.status === "Activo").length}
            </div>
            <p className="text-xs text-muted-foreground">En línea hoy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Inactivos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-muted-foreground">
              {usuariosList.filter((u) => u.status === "Inactivo").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Sin actividad reciente
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Roles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{roles.length}</div>
            <p className="text-xs text-muted-foreground">Roles configurados</p>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
        <CardContent className="space-y-4 p-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar usuarios por nombre o email..."
              className="pl-10"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Último Acceso</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usuariosList.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    {user.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                      {user.role.name}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        user.status === "Activo"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      {user.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {user.lastLogin}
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
                        onClick={() => {
                          setUsuariosList(usuariosList.filter((u) => u.id !== user.id));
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

      {/* Roles */}
      <Card className="bg-transparent rounded-none border-none shadow-none hover:shadow-none">
        <CardContent className="py-2 px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rol</TableHead>
                <TableHead>Usuarios Asignados</TableHead>
                <TableHead>Permisos</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.map((role, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">
                    {role.name}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                      {role.users} usuarios
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {role.permissions}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end">
                      <Button size="sm" variant="outline">
                        Configurar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal Agregar Usuario */}
      <Dialog open={openAddUsuario} onOpenChange={setOpenAddUsuario}>
        <DialogContent onClose={() => setOpenAddUsuario(false)}>
          <DialogHeader>
            <DialogTitle>Agregar Usuario</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              const rolSeleccionado = roles.find(r => r.name === usuarioForm.role);
              if (!rolSeleccionado) return;

              const nuevoUsuario: Usuario = {
                id: usuariosList.length + 1,
                name: usuarioForm.name,
                email: usuarioForm.email,
                role: rolSeleccionado,
                status: "Activo",
                lastLogin: new Date().toLocaleString("es-ES", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              };

              setUsuariosList([...usuariosList, nuevoUsuario]);
              setOpenAddUsuario(false);
              setUsuarioForm({ name: "", email: "", role: "" });
            }}
            className="space-y-4 py-4"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Nombre <span className="text-destructive">*</span>
              </label>
              <Input
                required
                value={usuarioForm.name}
                onChange={(e) =>
                  setUsuarioForm({ ...usuarioForm, name: e.target.value })
                }
                placeholder="Ej: Juan Pérez"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Email <span className="text-destructive">*</span>
              </label>
              <Input
                required
                type="email"
                value={usuarioForm.email}
                onChange={(e) =>
                  setUsuarioForm({ ...usuarioForm, email: e.target.value })
                }
                placeholder="usuario@ejemplo.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Rol <span className="text-destructive">*</span>
              </label>
              <select
                required
                value={usuarioForm.role}
                onChange={(e) =>
                  setUsuarioForm({ 
                    ...usuarioForm, 
                    role: e.target.value as "Administrador" | "Supervisor" | "Vendedor" | "Cajero"
                  })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Seleccionar rol</option>
                {roles.map((rol) => (
                  <option key={rol.name} value={rol.name}>
                    {rol.name} - {rol.permissions}
                  </option>
                ))}
              </select>
            </div>

            <DialogFooter>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpenAddUsuario(false)}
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