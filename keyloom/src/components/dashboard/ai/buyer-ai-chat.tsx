"use client";

import { AIChatWidget } from "./ai-chat-widget";

export function BuyerAIChat() {
  return (
    <AIChatWidget
      title="Property Advisor"
      placeholder="Ask about properties and investing..."
      apiEndpoint="/api/ai/buyer-recommend"
      suggestedQuestions={[
        "Which properties are cash-flow positive?",
        "How much can I afford?",
        "What should I look for as an investor?",
      ]}
    />
  );
}
