import { TokenPricing } from "../types/llm";

export interface TokenPricingRepository {
  getPricing(): TokenPricing;
}

export class MockTokenPricingRepository implements TokenPricingRepository {
  getPricing(): TokenPricing {
    return {
      pricePerInputToken: 0.001,
      pricePerOutputToken: 0.002,
      chargedTokenMultiplier: 1.1
    };
  }
}
