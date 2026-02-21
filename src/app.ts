import express from "express";
import { TokenUsageController } from "./controller/tokenUsageController";
import { InMemoryBillingRepository } from "./repository/billingRepository";
import { MockTokenPricingRepository } from "./repository/tokenPricingRepository";
import { buildRoutes } from "./routes";
import { MockLlmService } from "./service/mockLlmService";
import { TokenBillingService } from "./service/tokenBillingService";

export function createApp() {
  const app = express();

  const llmService = new MockLlmService();
  const pricingRepository = new MockTokenPricingRepository();
  const billingRepository = new InMemoryBillingRepository();

  const tokenBillingService = new TokenBillingService(
    llmService,
    pricingRepository,
    billingRepository
  );

  const tokenUsageController = new TokenUsageController(tokenBillingService);

  app.use(express.json());
  app.use("/api", buildRoutes(tokenUsageController));

  return app;
}
