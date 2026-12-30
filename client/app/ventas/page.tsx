import { Suspense } from "react";
import ConfigurationTabs from "./configurationTabs";

export default function VentasPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ConfigurationTabs />
    </Suspense>
  );
}
