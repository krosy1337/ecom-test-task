import { Card } from "antd";
import type { Product } from "../../api";
import "./ProductCard.css";

interface ProductCardProps {
  setCurrentProduct: (product: Product) => void;
  setIsModalOpen: (isOpen: boolean) => void;
  product: Product;
}

export function ProductCard({
  product,
  setCurrentProduct,
  setIsModalOpen,
}: ProductCardProps) {
  return (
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
      cover={
        <img
          className="product-card__image"
          alt={product.title}
          src={product.image}
        />
      }
      onClick={() => {
        setCurrentProduct(product);
        setIsModalOpen(true);
      }}
    >
      <div className="product-card__title">{product.title}</div>
      <div className="product-card__price">{product.price} ₽</div>
    </Card>
  );
}
