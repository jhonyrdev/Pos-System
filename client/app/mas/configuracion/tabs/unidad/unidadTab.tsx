"use client";

import { Unidad, unidades as unidadesData } from "@/types/ajustes";
import { useLocalStorageList } from "@/hooks/uselocalStorageList";

import CrudTab from "@/components/crud/crudTab";
import UnidadesTable from "./unidadTable";
import UnidadModal from "./unidadModal";

export default function UnidadesTab() {
  const { list, setList } =
    useLocalStorageList<Unidad>("unidades", unidadesData);

  return (
    <CrudTab
      title="Unidades de Medida"
      addLabel="Agregar Unidad"
      data={list}
      setData={setList}
      Table={UnidadesTable}
      Modal={UnidadModal}
    />
  );
}
