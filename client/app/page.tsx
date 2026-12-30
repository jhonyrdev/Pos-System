import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, ShoppingCart, TrendingUp, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="overflow-hidden group cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ventas Totales
            </CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-primary" />
              +20.1% respecto al mes pasado
            </p>
          </CardContent>
        </Card>

        <Card className="overflow-hidden group cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ventas
            </CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <ShoppingCart className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2,350</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-primary" />
              +180.1% respecto al mes pasado
            </p>
          </CardContent>
        </Card>

        <Card className="overflow-hidden group cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Inventario
            </CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Package className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12,234</div>
            <p className="text-xs text-muted-foreground mt-2">
              Productos en stock
            </p>
          </CardContent>
        </Card>

        <Card className="overflow-hidden group cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Clientes Activos
            </CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Users className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">573</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-primary" />
              +201 nuevos este mes
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Main Chart */}
        <Card className="col-span-4 overflow-hidden bg-transparent rounded-none border-none shadow-none hover:shadow-none">
          <CardHeader>
            <CardTitle>Resumen de Ventas</CardTitle>
            <p className="text-sm text-muted-foreground">Rendimiento mensual</p>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[280px] flex items-center justify-center bg-secondary/30 rounded-xl">
              <p className="text-muted-foreground text-sm">Gráfico de Ventas</p>
            </div>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card className="col-span-3 overflow-hidden">
          <CardHeader>
            <CardTitle>Ventas Recientes</CardTitle>
            <p className="text-sm text-muted-foreground">Últimas transacciones</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Juan Pérez", email: "juan@email.com", amount: "+$250.00" },
                { name: "María García", email: "maria@email.com", amount: "+$120.50" },
                { name: "Carlos López", email: "carlos@email.com", amount: "+$89.00" },
                { name: "Ana Rodríguez", email: "ana@email.com", amount: "+$350.00" },
                { name: "Pedro Martínez", email: "pedro@email.com", amount: "+$175.25" },
              ].map((sale, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer">
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{sale.name}</p>
                    <p className="text-xs text-muted-foreground">{sale.email}</p>
                  </div>
                  <div className="font-semibold text-primary">{sale.amount}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
