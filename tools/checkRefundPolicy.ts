import { Customer } from "@/types/customer";
import { Order } from "@/types/order";

export interface RefundPolicyResult {
  approved: boolean;
  reason: string;
  appliedRule: string;
}

export function checkRefundPolicy(
  customer: Customer,
  order: Order
): RefundPolicyResult {
  const today = new Date();
  const deliveryDate = new Date(order.deliveryDate);

  const daysSinceDelivery = Math.floor(
    (today.getTime() - deliveryDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (order.isDigital) {
    return {
      approved: false,
      reason: "Digital products are not eligible for refunds.",
      appliedRule: "Rule 4",
    };
  }

  if (order.status === "Refunded") {
    return {
      approved: false,
      reason: "Refund has already been processed.",
      appliedRule: "Rule 7",
    };
  }

  if (order.isFinalSale) {
    return {
      approved: false,
      reason: "Final sale items are not eligible for refunds.",
      appliedRule: "Rule 5",
    };
  }

  if (order.price > 10000) {
    return {
      approved: false,
      reason: "Order requires manual review because its value exceeds ₹10,000.",
      appliedRule: "Rule 8",
    };
  }

  if (daysSinceDelivery > 30) {
    return {
      approved: false,
      reason: "Refund request is outside the 30-day refund window.",
      appliedRule: "Rule 1",
    };
  }

  if (order.condition === "Damaged") {
    return {
      approved: true,
      reason: "Damaged products are eligible for refunds.",
      appliedRule: "Rule 2",
    };
  }

  if (order.condition === "Wrong Item") {
    return {
      approved: true,
      reason: "Wrong item delivered. Refund approved.",
      appliedRule: "Rule 3",
    };
  }

  return {
    approved: false,
    reason: "This order does not satisfy the refund policy.",
    appliedRule: "Default",
  };
}