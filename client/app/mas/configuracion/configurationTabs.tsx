"use client";

import { useSearchParams } from "next/navigation";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

import GeneralTab from "./tabs/general/generalTab";
import ImpuestosTab from "./tabs/impuestos/impuestosTab";
import UnidadesTab from "./tabs/unidad/unidadTab";
import MonedasTab from "./tabs/moneda/monedaTab";
import PagosTab from "./tabs/pagos/pagoTab";

export default function ConfiguracionTabs() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "general";

  return (
    <Tabs>
      <TabsList>
        <Link href="?tab=general"><TabsTrigger active={activeTab === "general"}>General</TabsTrigger></Link>
        <Link href="?tab=impuestos"><TabsTrigger active={activeTab === "impuestos"}>Impuestos</TabsTrigger></Link>
        <Link href="?tab=unidades"><TabsTrigger active={activeTab === "unidades"}>Unidades</TabsTrigger></Link>
        <Link href="?tab=monedas"><TabsTrigger active={activeTab === "monedas"}>Monedas</TabsTrigger></Link>
        <Link href="?tab=pagos"><TabsTrigger active={activeTab === "pagos"}>Pagos</TabsTrigger></Link>
      </TabsList>

      {activeTab === "general" && <GeneralTab />}
      {activeTab === "impuestos" && <ImpuestosTab />}
      {activeTab === "unidades" && <UnidadesTab />}
      {activeTab === "monedas" && <MonedasTab />}
      {activeTab === "pagos" && <PagosTab />}
    </Tabs>
  );
}
