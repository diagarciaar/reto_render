export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
};

// Datos de ejemplo del dojo. Sirven a la API /api/products y a la referencia /ssg.
// Úsalos como molde mental para crear tu propio lib/frases.ts en la Misión 3.
export const products: Product[] = [
  { id: 1, name: "Shuriken de acero", price: 12000, category: "Armas" },
  { id: 2, name: "Katana del clan", price: 350000, category: "Armas" },
  { id: 3, name: "Pergamino de invocación", price: 89000, category: "Jutsu" },
  { id: 4, name: "Banda ninja (hitai-ate)", price: 25000, category: "Equipo" },
  { id: 5, name: "Kunai x10", price: 40000, category: "Armas" },
];
