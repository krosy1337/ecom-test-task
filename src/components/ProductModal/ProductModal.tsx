import { ShoppingCartOutlined } from "@ant-design/icons";
import { Button, Modal } from "antd";
import type { Product } from "../../api";
import "./ProductModal.css";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  if (product === null) {
    return null;
  }

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={500}
      footer={[
        <Button
          icon={<ShoppingCartOutlined />}
          type="primary"
          onClick={onClose}
          key="buy"
        >
          Купить
        </Button>,
      ]}
    >
      <img
        className="product-modal__image"
        src={product.image}
        alt={product.title}
        key={product.id}
      />
      <div className="product-modal__properties">
        <div>Название: {product.title}</div>
        <div>Описание: {product.description}</div>
        <div>Категория: {product.category}</div>
        <div>Цена: {product.price} ₽</div>
      </div>
    </Modal>
  );
}
