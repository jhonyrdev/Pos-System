"use client";

import { Suspense } from "react";
import ConfigurationTab from "./configurationTab";

export default function ReportePage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ConfigurationTab />
    </Suspense>
  );
}
