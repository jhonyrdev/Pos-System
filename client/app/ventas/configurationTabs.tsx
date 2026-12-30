"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VentasTab from "./tabs/ventasB/ventasTab";
import FacturasTab from "./tabs/facturas/facturasTab";

export default function ConfigurationTabs() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "ventas";

  return (
    <Tabs className="space-y-6">
      <TabsList>
        <Link href="/ventas?tab=ventas">
          <TabsTrigger active={activeTab === "ventas"}>
            Ventas
          </TabsTrigger>
        </Link>

        <Link href="/ventas?tab=facturas">
          <TabsTrigger active={activeTab === "facturas"}>
            Facturas
          </TabsTrigger>
        </Link>
      </TabsList>

      {activeTab === "ventas" && <VentasTab />}
      {activeTab === "facturas" && <FacturasTab />}
    </Tabs>
  );
}
