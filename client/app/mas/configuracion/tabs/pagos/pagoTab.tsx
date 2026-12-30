"use client";

import {
  MetodoPago,
  metodoPagos as metodoPagosData,
} from "@/types/ajustes";
import { useLocalStorageList } from "@/hooks/uselocalStorageList";

import CrudTab from "@/components/crud/crudTab";
import PagosTable from "./pagoTable";
import MetodoPagoModal from "./pagoModal";

export default function PagosTab() {
  const { list, setList } =
    useLocalStorageList<MetodoPago>("metodosPagos", metodoPagosData);

  return (
    <CrudTab
      title="Métodos de Pago"
      addLabel="Agregar Método"
      data={list}
      setData={setList}
      Table={PagosTable}
      Modal={MetodoPagoModal}
    />
  );
}
