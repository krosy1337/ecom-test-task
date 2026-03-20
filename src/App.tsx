import { SearchOutlined } from "@ant-design/icons";
import { Card, Input } from "antd";
import { useState } from "react";
import "./App.css";
import { ProductModal } from "./components/ProductModal/ProductModal";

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

    image: "https://example.com/img/3.jpg",

    description: "Водонепроницаемые, GPS, 7‑дневный аккумулятор",
  },

  {
    id: 2,

    title: "Моноколесо O200",

    price: 14599,

    category: "Транспорт",

    image:
      "https://www.pult.ru/upload/iblock/37e/37e36f6de8d10be524641b158658e962.jpg",

    description: "Очень крутое моноколесо с мощным мотором и стильным дизайном",
  },

  {
    id: 3,

    title: "Телевизор Samsung A85",

    price: 40799,

    category: "Телевизоры",

    image: "https://example.com/img/3.jpg",

    description: "Самый крутой 4к телевизор в мире",
  },

  {
    id: 4,

    title: "Ноутбук Lenovo Y200",

    price: 76899,

    category: "Ноутбуки",

    image: "https://example.com/img/4.jpg",

    description: "Нереально мощный ноутбук с видеокартой 5060",
  },
];

const suffix = <SearchOutlined style={{ fontSize: 16 }} />;

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);

  const onClose = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="container">
        <Input
          placeholder="Введите название товара"
          style={{
            maxWidth: 500,
          }}
          suffix={suffix}
        />

        <div className="products">
          {products.map((product) => (
            <Card
              style={{
                width: 200,
                height: 300,
                display: "flex",
                flexDirection: "column",
              }}
              styles={{
                cover: {
                  marginBottom: "auto",
                },
              }}
              key={product.id}
              hoverable
              cover={<img alt={product.title} src={product.image} />}
              onClick={() => {
                setCurrentProduct(product);
                setIsModalOpen(true);
              }}
            >
              <div className="product-title">{product.title}</div>
              <div className="product-price">{product.price} ₽</div>
            </Card>
          ))}
        </div>
      </div>
      {currentProduct && (
        <ProductModal
          product={currentProduct}
          isOpen={isModalOpen}
          onClose={onClose}
        />
      )}
    </>
  );
}
