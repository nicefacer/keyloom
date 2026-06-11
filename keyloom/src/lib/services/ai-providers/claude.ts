import Anthropic from "@anthropic-ai/sdk";
import type { AIProvider, AIContext, AIResponse } from "../ai";

const SYSTEM_PROMPT = `You are Keyloom's AI assistant, specializing in seller-financed real estate.
You help retiring homeowners (sellers) understand their income potential and help buyers
who can't get traditional mortgages find and finance properties.
Be concise, use markdown formatting, and provide actionable advice.
Always frame advice in the context of seller financing, not traditional mortgages.`;

export class ClaudeAIProvider implements AIProvider {
  private readonly client: Anthropic;
  private readonly model = "claude-opus-4-8";
  private readonly provider = "claude";

  constructor() {
    this.client = new Anthropic();
  }

  async generateResponse(prompt: string, context: AIContext): Promise<AIResponse> {
    const contextStr = this.buildContext(context);

    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 2048,
      thinking: { type: "adaptive" },
      system: `${SYSTEM_PROMPT}\n\nUser context: ${contextStr}`,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    return {
      provider: this.provider,
      content: textBlock?.text || "I wasn't able to generate a response. Please try again.",
    };
  }

  async explainContract(terms: Record<string, unknown>): Promise<AIResponse> {
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 2048,
      thinking: { type: "adaptive" },
      system: `${SYSTEM_PROMPT}\n\nYou are explaining a seller-financed real estate contract to a buyer. Use plain language, avoid legal jargon, and highlight what matters most to the buyer.`,
      messages: [
        {
          role: "user",
          content: `Please explain this seller-financed agreement in plain English:\n\n${JSON.stringify(terms, null, 2)}`,
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    return {
      provider: this.provider,
      content: textBlock?.text || "I wasn't able to explain this contract. Please try again.",
    };
  }

  async suggestNegotiation(params: {
    propertyPrice: number;
    askingMonthly: number;
    buyerBudget?: number;
    marketData?: Record<string, unknown>;
  }): Promise<AIResponse> {
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 2048,
      thinking: { type: "adaptive" },
      system: `${SYSTEM_PROMPT}\n\nYou are a negotiation advisor helping a buyer make a fair offer on a seller-financed property. Suggest realistic terms that benefit both parties.`,
      messages: [
        {
          role: "user",
          content: `Help me negotiate terms for this property:\n\n- Property Price: $${params.propertyPrice.toLocaleString()}\n- Asking Monthly Payment: $${params.askingMonthly.toLocaleString()}/month\n${params.buyerBudget ? `- My Budget: $${params.buyerBudget.toLocaleString()}/month` : ""}\n\nSuggest down payment amounts, monthly payment ranges, and term structures.`,
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    return {
      provider: this.provider,
      content: textBlock?.text || "I wasn't able to generate suggestions. Please try again.",
    };
  }

  private buildContext(context: AIContext): string {
    const parts = [`Role: ${context.role}`];
    if (context.propertyData) {
      parts.push(`Property: ${JSON.stringify(context.propertyData)}`);
    }
    if (context.agreementData) {
      parts.push(`Agreement: ${JSON.stringify(context.agreementData)}`);
    }
    if (context.additionalContext) {
      parts.push(context.additionalContext);
    }
    return parts.join("\n");
  }
}
