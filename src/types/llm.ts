export interface LlmCompletionRequest {
  clientId: string;
  prompt: string;
}

export interface LlmCompletionResponse {
  answer: string;
  promptTokens: number;
  completionTokens: number;
  totalTokensUsed: number;
  totalTokensCharged: number;
  chargedAmount: number;
}

export interface TokenPricing {
  pricePerInputToken: number;
  pricePerOutputToken: number;
  chargedTokenMultiplier: number;
}

export interface BillingRecord {
  id: string;
  clientId: string;
  prompt: string;
  answer: string;
  promptTokens: number;
  completionTokens: number;
  totalTokensUsed: number;
  totalTokensCharged: number;
  chargedAmount: number;
  createdAt: string;
}
