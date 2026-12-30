export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string;
  productos: number;
};

export const categorias: Categoria[] = [
  {
    id: 1,
    nombre: "Bebidas",
    descripcion: "Todo tipo de bebidas",
    productos: 12,
  },
  {
    id: 2,
    nombre: "Snacks",
    descripcion: "Aperitivos y piqueos",
    productos: 45,
  },
];