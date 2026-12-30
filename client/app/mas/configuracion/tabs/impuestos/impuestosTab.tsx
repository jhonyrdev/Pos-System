"use client";

import { impuestos as impuestosData, Impuesto } from "@/types/ajustes";
import { useLocalStorageList } from "@/hooks/uselocalStorageList";

import CrudTab from "@/components/crud/crudTab";
import ImpuestosTable from "./impuestosTable";
import ImpuestoModal from "./impuestosModal";

export default function ImpuestosTab() {
  const { list, setList } =
    useLocalStorageList<Impuesto>("impuestos", impuestosData);

  return (
    <CrudTab
      title="Impuestos"
      addLabel="Agregar Impuesto"
      data={list}
      setData={setList}
      Table={ImpuestosTable}
      Modal={ImpuestoModal}
    />
  );
}
