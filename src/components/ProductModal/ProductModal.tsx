import { Button, Modal } from "antd";
import type { Product } from "../../App";
import "./ProductModal.css";

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={500}
      footer={[
        <Button type="primary" onClick={onClose}>
          Купить
        </Button>,
      ]}
    >
      <img
        className="product-modal__image"
        src={product.image}
        alt={product.title}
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
