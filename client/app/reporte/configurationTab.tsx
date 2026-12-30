"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import CardItem from "@/components/reportes/cardItems";
import ChartCard from "@/components/reportes/cardCharts";
import BestSellers from "@/components/reportes/cardBestSellers";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  Wallet,
} from "lucide-react";

const tabs = [
  {
    key: "general",
    label: "General",
    content: () => (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">Reporte General</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <CardItem title="Ingresos este mes" value="$12,450.00" percent="+15%" icon={<TrendingUp className="h-5 w-5 text-primary" />} bg="bg-primary/10" />
          <CardItem title="Gastos operativos" value="$4,200.00" percent="-2%" icon={<TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />} bg="bg-red-100 dark:bg-red-900/20" />
          <CardItem title="Margen Neto" value="$8,250.00" percent="66.2% de margen" icon={<BarChart3 className="h-5 w-5 text-primary" />} bg="bg-primary/10" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <ChartCard title="Ventas Anuales" placeholder="Gráfico de Barras" />
          <ChartCard title="Top Productos" placeholder="Gráfico de Dona" />
        </div>
      </div>
    ),
  },
  {
    key: "hoy",
    label: "Hoy",
    content: () => (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">Reporte Diario</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <CardItem title="Ventas Hoy" value="$1,234.00" percent="32 Transacciones" icon={<DollarSign className="h-5 w-5 text-primary" />} bg="bg-primary/10" />
          <CardItem title="Efectivo en Caja" value="$850.00" percent="Saldo actual" icon={<Wallet className="h-5 w-5 text-primary" />} bg="bg-primary/10" />
          <CardItem title="Tarjeta / Digital" value="$384.00" percent="Pagos digitales" icon={<Percent className="h-5 w-5 text-primary" />} bg="bg-primary/10" />
          <CardItem title="Ticket Promedio" value="$38.56" percent="Por transacción" icon={<DollarSign className="h-5 w-5 text-primary" />} bg="bg-primary/10" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <ChartCard title="Ventas por Hora" placeholder="Gráfico de Línea" className="col-span-2" />
          <BestSellers />
        </div>
      </div>
    ),
  },
];

export default function ConfigurationTab() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "general";

  return (
    <div className="space-y-8">
      <Tabs className="space-y-6">
        <TabsList>
          {tabs.map((tab) => (
            <Link key={tab.key} href={`/reporte?tab=${tab.key}`}>
              <TabsTrigger active={activeTab === tab.key}>{tab.label}</TabsTrigger>
            </Link>
          ))}
        </TabsList>

        {tabs.map(
          (tab) => activeTab === tab.key && <TabsContent key={tab.key}>{tab.content()}</TabsContent>
        )}
      </Tabs>
    </div>
  );
}
