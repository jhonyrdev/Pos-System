import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Users2, Settings } from "lucide-react"
import Link from "next/link"

export default function MasPage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
                {/* Users Card */}
                <Card className="hover:border-primary transition-colors cursor-pointer">
                    <Link href="/mas/usuarios">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Users2 className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <CardTitle>Usuarios</CardTitle>
                                    <CardDescription>
                                        Gestión de usuarios y permisos
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Usuarios activos:</span>
                                    <span className="font-medium">12</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Roles configurados:</span>
                                    <span className="font-medium">4</span>
                                </div>
                                <Button variant="outline" size="sm" className="w-full mt-4">
                                    Gestionar Usuarios
                                </Button>
                            </div>
                        </CardContent>
                    </Link>
                </Card>

                {/* Branches Card */}
                <Card className="hover:border-primary transition-colors cursor-pointer">
                    <Link href="/mas/sucursal">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Building2 className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <CardTitle>Sucursales</CardTitle>
                                    <CardDescription>
                                        Administración de sucursales
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Sucursales activas:</span>
                                    <span className="font-medium">3</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Sucursal actual:</span>
                                    <span className="font-medium">Principal</span>
                                </div>
                                <Button variant="outline" size="sm" className="w-full mt-4">
                                    Gestionar Sucursales
                                </Button>
                            </div>
                        </CardContent>
                    </Link>
                </Card>

                {/* Configuration Card */}
                <Card className="hover:border-primary transition-colors cursor-pointer">
                    <Link href="/mas/configuracion">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                    <Settings className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <CardTitle>Configuración</CardTitle>
                                    <CardDescription>
                                        Ajustes del sistema
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Categorías:</span>
                                    <span className="font-medium">8</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Opciones:</span>
                                    <span className="font-medium">24</span>
                                </div>
                                <Button variant="outline" size="sm" className="w-full mt-4">
                                    Ir a Configuración
                                </Button>
                            </div>
                        </CardContent>
                    </Link>
                </Card>
            </div>
        </div>
    )
}
