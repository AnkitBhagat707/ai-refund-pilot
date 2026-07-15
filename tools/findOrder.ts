import orders from "@/data/orders.json";
import { Order } from "@/types/order";

export function findOrder(orderId: string): Order | null {
  const order = orders.find(
    (order) => order.id === orderId
  );

  return (order as Order) ?? null;
}