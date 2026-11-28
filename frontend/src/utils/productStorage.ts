
import { products as defaultProducts } from "../data/products";
import type { Product } from "../data/products";

const PRODUCTS_KEY = "furniai-products";
const PRODUCTS_EVENT = "furniai-products-updated";

export function getStoredProducts(): Product[] {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);

    if (saved) {
      return JSON.parse(saved) as Product[];
    }

    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
    return defaultProducts;
  } catch {
    return defaultProducts;
  }
}

export function saveProducts(products: Product[]): void {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));

  // Notify components in the same browser tab.
  window.dispatchEvent(new Event(PRODUCTS_EVENT));
}

export function subscribeToProducts(callback: () => void) {
  window.addEventListener(PRODUCTS_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(PRODUCTS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export { PRODUCTS_EVENT };
