
import { useEffect, useState } from "react";
import type { Product } from "../data/products";
import {
  getStoredProducts,
  subscribeToProducts,
} from "../utils/productStorage";

export default function useProducts() {
  const [products, setProducts] = useState<Product[]>(getStoredProducts);

  useEffect(() => {
    return subscribeToProducts(() => {
      setProducts(getStoredProducts());
    });
  }, []);

  return products;
}
