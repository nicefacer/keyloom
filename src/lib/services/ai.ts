export type AIContext = {
  role: "seller" | "buyer";
  userId: string;
  propertyData?: Record<string, unknown>;
  agreementData?: Record<string, unknown>;
  offerData?: Record<string, unknown>;
  additionalContext?: string;
};

export type AIResponse = {
  content: string;
  provider: string;
};

export interface AIProvider {
  generateResponse(prompt: string, context: AIContext): Promise<AIResponse>;
  explainContract(terms: Record<string, unknown>): Promise<AIResponse>;
  suggestNegotiation(params: {
    propertyPrice: number;
    askingMonthly: number;
    buyerBudget?: number;
    marketData?: Record<string, unknown>;
  }): Promise<AIResponse>;
}

export async function getAIProvider(): Promise<AIProvider> {
  const provider = process.env.AI_PROVIDER || "mock";

  if (provider === "claude") {
    const { ClaudeAIProvider } = await import("./ai-providers/claude");
    return new ClaudeAIProvider();
  }

  const { MockAIProvider } = await import("./ai-providers/mock");
  return new MockAIProvider();
}
