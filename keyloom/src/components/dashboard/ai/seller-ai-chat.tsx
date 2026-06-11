"use client";

import { AIChatWidget } from "./ai-chat-widget";

export function SellerAIChat() {
  return (
    <AIChatWidget
      title="Income Advisor"
      placeholder="Ask about your retirement income..."
      apiEndpoint="/api/ai/seller-income"
      suggestedQuestions={[
        "How much can I earn from my property?",
        "What term length should I offer?",
        "What should I look for in a buyer?",
      ]}
    />
  );
}
