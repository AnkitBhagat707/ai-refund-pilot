export interface RefundRequest {
  customerEmail: string;
  orderId: string;
  userMessage: string;
}

export interface RefundResponse {
  decision: "APPROVED" | "REJECTED" | "MANUAL_REVIEW";
  confidence: number;
  reason: string;
  appliedRules: string[];
  logs: string[];
}