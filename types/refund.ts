export interface RefundDecision {
  approved: boolean;
  confidence: number;
  reason: string;
  appliedRules: string[];
}