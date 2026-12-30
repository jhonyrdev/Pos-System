export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
};

// Arrays tipados
export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Coca Cola 500ml",
    categoria: "Bebidas",
    precio: 25,
    stock: 100,
  },
  {
    id: 2,
    nombre: "Papas Fritas",
    categoria: "Snacks",
    precio: 15,
    stock: 50,
  },
];
