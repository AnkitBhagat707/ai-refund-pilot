export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyTier: "Silver" | "Gold" | "Platinum";
  refundHistory: number;
  orders: string[];
}