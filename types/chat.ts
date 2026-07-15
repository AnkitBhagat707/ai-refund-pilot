export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  success: boolean;
  data?: unknown;
  error?: string;
}