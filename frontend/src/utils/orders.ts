
import type { Product } from "../data/products";

export interface OrderItem {
  product: Product;
  quantity: number;
}

export type OrderStatus =
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface OrderAddress {
  fullName: string;
  phone: string;
  address: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface CustomerOrder {
  id: string;
  customerName: string;
  email: string;
  items: OrderItem[];
  address: OrderAddress;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  createdAt: string;
}

const ORDERS_KEY = "furniai-demo-orders";

export function getOrders(): CustomerOrder[] {
  try {
    const saved = localStorage.getItem(ORDERS_KEY);
    return saved ? JSON.parse(saved) as CustomerOrder[] : [];
  } catch {
    return [];
  }
}

export function getOrderById(id: string): CustomerOrder | undefined {
  return getOrders().find((order) => order.id === id);
}

export function saveOrder(
  order: Omit<CustomerOrder, "id" | "createdAt" | "status">
): CustomerOrder {
  const newOrder: CustomerOrder = {
    ...order,
    id: `FAI-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: "Confirmed",
  };

  const orders = getOrders();
  orders.unshift(newOrder);

  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

  return newOrder;
}

export function getCustomerOrders(email: string): CustomerOrder[] {
  return getOrders().filter(
    (order) => order.email.toLowerCase() === email.toLowerCase()
  );
}

export function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): boolean {
  const orders = getOrders();

  const orderIndex = orders.findIndex(
    (order) => order.id === orderId
  );

  if (orderIndex === -1) return false;

  orders[orderIndex] = {
    ...orders[orderIndex],
    status,
  };

  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

  window.dispatchEvent(new Event("furniai-orders-updated"));

  return true;
}

export function subscribeToOrders(callback: () => void) {
  window.addEventListener("furniai-orders-updated", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("furniai-orders-updated", callback);
    window.removeEventListener("storage", callback);
  };
}