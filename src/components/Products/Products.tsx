import { Spin } from "antd";
import { useState } from "react";
import { type Product } from "../../api";
import { useProducts } from "../../hooks/useProducts";
import { ProductCard } from "../ProductCard/ProductCard";
import { ProductModal } from "../ProductModal/ProductModal";
import "./Products.css";

interface ProductsProps {
  search: string;
}

export function Products({ search }: ProductsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const { products, isProductsLoading } = useProducts(search);

  const onModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {isProductsLoading ? (
        <Spin description="Загрузка..." />
      ) : (
        <div className="products">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              setCurrentProduct={setCurrentProduct}
              setIsModalOpen={setIsModalOpen}
            />
          ))}
        </div>
      )}
      <ProductModal
        product={currentProduct}
        isOpen={isModalOpen}
        onClose={onModalClose}
      />
    </>
  );
}
