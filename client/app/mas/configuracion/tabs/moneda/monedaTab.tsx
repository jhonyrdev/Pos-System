"use client";

import { Moneda, monedas as monedasData } from "@/types/ajustes";
import { useLocalStorageList } from "@/hooks/uselocalStorageList";

import CrudTab from "@/components/crud/crudTab";
import MonedasTable from "./monedaTable";
import MonedaModal from "./monedaModal";

export default function MonedasTab() {
  const { list, setList } =
    useLocalStorageList<Moneda>("monedas", monedasData);

  return (
    <CrudTab
      title="Monedas"
      addLabel="Agregar Moneda"
      data={list}
      setData={setList}
      Table={MonedasTable}
      Modal={MonedaModal}
      onCreate={(moneda, data) => {
        if (moneda.principal) {
          return [
            ...data.map((m) => ({ ...m, principal: false })),
            moneda,
          ];
        }
        return [...data, moneda];
      }}
    />
  );
}
