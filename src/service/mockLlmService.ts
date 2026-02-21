export interface MockLlmResult {
  answer: string;
  promptTokens: number;
  completionTokens: number;
}

export class MockLlmService {
  complete(prompt: string): MockLlmResult {
    const normalizedPrompt = prompt.trim();
    const promptTokens = this.estimateTokens(normalizedPrompt);

    const answer = `Mocked LLM answer: ${normalizedPrompt.split("").reverse().join("")}`;
    const completionTokens = this.estimateTokens(answer);

    return {
      answer,
      promptTokens,
      completionTokens
    };
  }

  private estimateTokens(text: string): number {
    if (!text) {
      return 0;
    }

    return text.split(/\s+/).length;
  }
}
