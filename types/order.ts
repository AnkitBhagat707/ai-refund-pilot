export interface Order {
  id: string;
  customerId: string;
  product: string;
  category: string;
  price: number;

  purchaseDate: string;
  deliveryDate: string;
  refundRequestDate: string;

  status: "Delivered" | "Refunded";

  condition: "Good" | "Damaged" | "Wrong Item";

  isDigital: boolean;
  isFinalSale: boolean;
  opened: boolean;
  refundRequested: boolean;
}