import { useEffect, useMemo, useState } from "react";
import { fetchProducts, type Product } from "../api";

export const useProducts = (
  search: string,
): {
  products: Product[];
  isProductsLoading: boolean;
} => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then((products) => {
      setIsLoading(false);
      setProducts(products);
    });
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  return { products: filteredProducts, isProductsLoading: isLoading };
};
