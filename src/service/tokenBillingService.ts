import { BillingRepository } from "../repository/billingRepository";
import { TokenPricingRepository } from "../repository/tokenPricingRepository";
import { BillingRecord, LlmCompletionRequest, LlmCompletionResponse } from "../types/llm";
import { MockLlmService } from "./mockLlmService";

export class TokenBillingService {
  constructor(
    private readonly llmService: MockLlmService,
    private readonly tokenPricingRepository: TokenPricingRepository,
    private readonly billingRepository: BillingRepository
  ) {}

  processCompletion(request: LlmCompletionRequest): LlmCompletionResponse {
    const llmResult = this.llmService.complete(request.prompt);
    const pricing = this.tokenPricingRepository.getPricing();

    const totalTokensUsed = llmResult.promptTokens + llmResult.completionTokens;
    const totalTokensCharged = Math.ceil(totalTokensUsed * pricing.chargedTokenMultiplier);

    const chargedAmount = Number(
      (
        llmResult.promptTokens * pricing.pricePerInputToken +
        llmResult.completionTokens * pricing.pricePerOutputToken
      ).toFixed(4)
    );

    const billingRecord: BillingRecord = {
      id: `bill_${Date.now()}`,
      clientId: request.clientId,
      prompt: request.prompt,
      answer: llmResult.answer,
      promptTokens: llmResult.promptTokens,
      completionTokens: llmResult.completionTokens,
      totalTokensUsed,
      totalTokensCharged,
      chargedAmount,
      createdAt: new Date().toISOString()
    };

    this.billingRepository.save(billingRecord);

    console.log("[Token Billing]");
    console.log(`Client: ${request.clientId}`);
    console.log(`Tokens used (LLM): ${totalTokensUsed}`);
    console.log(`Tokens charged: ${totalTokensCharged}`);
    console.log(`Charged amount (USD): ${chargedAmount}`);

    return {
      answer: llmResult.answer,
      promptTokens: llmResult.promptTokens,
      completionTokens: llmResult.completionTokens,
      totalTokensUsed,
      totalTokensCharged,
      chargedAmount
    };
  }
}
