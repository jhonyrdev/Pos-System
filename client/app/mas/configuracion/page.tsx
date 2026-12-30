import { Suspense } from "react";
import ConfiguracionTabs from "./configurationTabs";

export default function ConfiguracionPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ConfiguracionTabs />
    </Suspense>
  );
}
