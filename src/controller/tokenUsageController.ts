import { Request, Response } from "express";
import { TokenBillingService } from "../service/tokenBillingService";
import { LlmCompletionRequest } from "../types/llm";

export class TokenUsageController {
  constructor(private readonly tokenBillingService: TokenBillingService) {}

  complete = (request: Request, response: Response): void => {
    const { clientId, prompt } = request.body as Partial<LlmCompletionRequest>;

    if (!clientId || !prompt) {
      response.status(400).json({
        message: "clientId and prompt are required"
      });
      return;
    }

    const result = this.tokenBillingService.processCompletion({ clientId, prompt });

    response.status(200).json({
      message: "LLM completion simulated successfully",
      data: result
    });
  };
}
