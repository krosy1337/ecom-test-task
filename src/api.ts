export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,

    title: "Смарт‑часы X100 с довольно длинным названием",

    price: 7490,

    category: "Гаджеты",

    image: "https://placehold.co/100x1000",

    description: "Водонепроницаемые, GPS, 7‑дневный аккумулятор",
  },

  {
    id: 2,

    title: "Моноколесо O200",

    price: 14599,

    category: "Транспорт",

    image: "https://placehold.co/200",

    description: "Очень крутое моноколесо с мощным мотором и стильным дизайном",
  },

  {
    id: 3,

    title: "Телевизор Samsung A85",

    price: 40799,

    category: "Телевизоры",

    image: "https://placehold.co/300x600",

    description: "Самый крутой 4к телевизор в мире",
  },

  {
    id: 4,

    title: "Ноутбук Lenovo Y200",

    price: 76899,

    category: "Ноутбуки",

    image: "https://placehold.co/400",

    description: "Нереально мощный ноутбук с видеокартой 5060",
  },
];

export const fetchProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 1000);
  });
};
