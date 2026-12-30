"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CrudTabProps<T> {
  title: string;
  addLabel: string;

  data: T[];
  setData: (data: T[]) => void;

  Table: React.ComponentType<{
    data: T[];
    onDelete: (id: number) => void;
  }>;

  Modal: React.ComponentType<{
    open: boolean;
    onOpenChange: (open: boolean) => void;
    nextId: number;
    onCreate: (item: T) => void;
  }>;

  /** opcionales */
  onCreate?: (item: T, data: T[]) => T[];
  onDelete?: (id: number, data: T[]) => T[];
}

export default function CrudTab<T extends { id: number }>({
  title,
  addLabel,
  data,
  setData,
  Table,
  Modal,
  onCreate,
  onDelete,
}: CrudTabProps<T>) {
  const [open, setOpen] = useState(false);

  const handleCreate = (item: T) => {
    const next = onCreate
      ? onCreate(item, data)
      : [...data, item];

    setData(next);
    setOpen(false);
  };

  const handleDelete = (id: number) => {
    const next = onDelete
      ? onDelete(id, data)
      : data.filter((i) => i.id !== id);

    setData(next);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-bold">{title}</h3>

        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          {addLabel}
        </Button>
      </div>

      <Table data={data} onDelete={handleDelete} />

      <Modal
        open={open}
        onOpenChange={setOpen}
        nextId={data.length + 1}
        onCreate={handleCreate}
      />
    </div>
  );
}
