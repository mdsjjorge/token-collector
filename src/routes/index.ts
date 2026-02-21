import { Router } from "express";
import { TokenUsageController } from "../controller/tokenUsageController";

export function buildRoutes(tokenUsageController: TokenUsageController): Router {
  const router = Router();

  router.post("/llm/complete", tokenUsageController.complete);

  return router;
}
