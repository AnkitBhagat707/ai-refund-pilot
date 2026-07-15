import orders from "@/data/orders.json";
import { Order } from "@/types/order";

export function findOrderById(
  orderId: string
): Order | undefined {
  return orders.find(
    (order) => order.id === orderId
  ) as Order | undefined;
}

export function findOrdersByCustomer(
  customerId: string
): Order[] {
  return orders.filter(
    (order) => order.customerId === customerId
  ) as Order[];
}