import type { AIProvider, AIContext, AIResponse } from "../ai";

export class MockAIProvider implements AIProvider {
  private readonly provider = "mock";

  async generateResponse(prompt: string, context: AIContext): Promise<AIResponse> {
    await this.simulateDelay();

    if (context.role === "seller") {
      return this.sellerResponse(prompt, context);
    }
    return this.buyerResponse(prompt);
  }

  async explainContract(terms: Record<string, unknown>): Promise<AIResponse> {
    await this.simulateDelay();

    const price = terms.propertyPrice || terms.price || "the agreed amount";
    const monthly = terms.monthlyPayment || "the monthly amount";
    const downPayment = terms.downPayment || "the down payment";
    const term = terms.termYears || terms.term || "the agreed term";

    return {
      provider: this.provider,
      content: `## Contract Summary

**Purchase Price:** $${Number(price).toLocaleString()}
**Down Payment:** $${Number(downPayment).toLocaleString()}
**Monthly Payment:** $${Number(monthly).toLocaleString()}/month
**Term:** ${term} years

### What This Means For You

This is a **seller-financed agreement**, which means you're paying the seller directly instead of a bank. Here's what you should know:

1. **Monthly Payments** — You'll pay $${Number(monthly).toLocaleString()} each month directly to the seller. Payments are typically due on the 1st of each month.

2. **Down Payment** — Your upfront payment of $${Number(downPayment).toLocaleString()} shows good faith and reduces the total amount you'll finance.

3. **Ownership Transfer** — You'll receive full ownership once all payments are complete. Until then, the seller retains the title as security.

4. **Late Payments** — If specified, late fees may apply after a grace period (typically 10-15 days). Consistent late payments could trigger default proceedings.

5. **Insurance & Maintenance** — As the buyer, you're typically responsible for property insurance and routine maintenance during the payment period.

### Key Benefits
- No bank approval needed
- Flexible terms negotiated directly
- Building equity from day one
- Potential for below-market interest rates`,
    };
  }

  async suggestNegotiation(params: {
    propertyPrice: number;
    askingMonthly: number;
    buyerBudget?: number;
    marketData?: Record<string, unknown>;
  }): Promise<AIResponse> {
    await this.simulateDelay();

    const { propertyPrice, askingMonthly, buyerBudget } = params;
    const suggestedDown = Math.round(propertyPrice * 0.1);
    const suggestedMonthlyLow = Math.round(askingMonthly * 0.85);
    const suggestedMonthlyHigh = Math.round(askingMonthly * 0.95);
    const termShort = 15;
    const termLong = 30;

    const withinBudget = buyerBudget ? askingMonthly <= buyerBudget : true;

    return {
      provider: this.provider,
      content: `## Negotiation Suggestions

### Property Analysis
- **Listed Price:** $${propertyPrice.toLocaleString()}
- **Asking Monthly:** $${askingMonthly.toLocaleString()}/month
${buyerBudget ? `- **Your Budget:** $${buyerBudget.toLocaleString()}/month` : ""}
${withinBudget ? "✅ This property fits within your budget." : "⚠️ The asking monthly payment exceeds your budget."}

### Suggested Down Payment
- **Recommended:** $${suggestedDown.toLocaleString()} (10% of purchase price)
- A higher down payment (15-20%) can help negotiate a lower monthly rate
- Minimum recommended: $${Math.round(propertyPrice * 0.05).toLocaleString()} (5%)

### Suggested Monthly Payment Range
- **Fair range:** $${suggestedMonthlyLow.toLocaleString()} – $${suggestedMonthlyHigh.toLocaleString()}/month
- This represents a 5-15% reduction from the asking price, which is typical in seller-financed deals

### Term Structures
| Term | Monthly (est.) | Total Paid | Interest Saved |
|------|---------------|------------|----------------|
| ${termShort} years | $${Math.round((propertyPrice - suggestedDown) / (termShort * 12)).toLocaleString()} | $${(Math.round((propertyPrice - suggestedDown) / (termShort * 12)) * termShort * 12 + suggestedDown).toLocaleString()} | More |
| ${termLong} years | $${Math.round((propertyPrice - suggestedDown) / (termLong * 12)).toLocaleString()} | $${(Math.round((propertyPrice - suggestedDown) / (termLong * 12)) * termLong * 12 + suggestedDown).toLocaleString()} | Less |

### Negotiation Tips
1. **Start with a fair offer** — 5-10% below asking is reasonable for seller-financed deals
2. **Emphasize your strengths** — verified income, good payment history, and platform reputation help
3. **Be flexible on terms** — if the seller won't budge on price, negotiate the term length or down payment
4. **Show commitment** — a larger down payment signals serious intent`,
    };
  }

  private sellerResponse(prompt: string, context: AIContext): AIResponse {
    const lowerPrompt = prompt.toLowerCase();

    if (lowerPrompt.includes("income") || lowerPrompt.includes("earn") || lowerPrompt.includes("retirement")) {
      const propertyValue = (context.propertyData?.price as number) || 350000;
      const monthlyIncome = Math.round(propertyValue / 360);
      const yearlyIncome = monthlyIncome * 12;

      return {
        provider: this.provider,
        content: `Based on a property valued at **$${propertyValue.toLocaleString()}**, here's your potential retirement income:

### Monthly Income Projection
- **Conservative (30-year term):** $${monthlyIncome.toLocaleString()}/month ($${yearlyIncome.toLocaleString()}/year)
- **Moderate (20-year term):** $${Math.round(propertyValue / 240).toLocaleString()}/month ($${(Math.round(propertyValue / 240) * 12).toLocaleString()}/year)
- **Aggressive (15-year term):** $${Math.round(propertyValue / 180).toLocaleString()}/month ($${(Math.round(propertyValue / 180) * 12).toLocaleString()}/year)

### Key Factors
- Shorter terms mean higher monthly payments to you
- Seller financing typically yields 4-8% returns
- Your income is backed by the property as collateral
- Payments are protected by Keyloom's escrow system

### Recommendation
For stable retirement income, a **20-25 year term** balances good monthly payments with buyer affordability, maximizing your pool of qualified buyers.`,
      };
    }

    return {
      provider: this.provider,
      content: `I can help you with your seller financing questions. Here are some topics I can assist with:

- **Income projections** — Ask "How much can I earn from my property?"
- **Term recommendations** — Ask "What term length should I offer?"
- **Buyer qualification** — Ask "What should I look for in a buyer?"
- **Market insights** — Ask "What are current seller financing rates?"

What would you like to know?`,
    };
  }

  private buyerResponse(prompt: string): AIResponse {
    const lowerPrompt = prompt.toLowerCase();

    if (lowerPrompt.includes("cash flow") || lowerPrompt.includes("cashflow") || lowerPrompt.includes("positive")) {
      return {
        provider: this.provider,
        content: `### Cash-Flow Positive Properties

Based on current listings, here are strategies to find cash-flow positive properties:

1. **Look for properties where estimated rent exceeds the monthly payment** — these generate positive cash flow from day one
2. **Multi-family properties** often have the best cash-flow potential
3. **Target properties with monthly payments under $1,500** — these tend to have the best rent-to-payment ratios

### What Makes a Property Cash-Flow Positive?
- Monthly Rent > Monthly Payment + Insurance + Maintenance
- Typical maintenance reserve: 1% of property value annually
- Insurance: varies by location, typically $100-300/month

Use the Discover page filters to sort by "Cash Flow Positive" to find matching properties.`,
      };
    }

    if (lowerPrompt.includes("afford") || lowerPrompt.includes("budget") || lowerPrompt.includes("qualify")) {
      return {
        provider: this.provider,
        content: `### Affordability Guide

A common rule of thumb for seller-financed properties:

- **Monthly payment should be ≤ 30% of your gross income**
- **Down payment: 5-20%** of the purchase price
- **Emergency fund:** Keep 3-6 months of payments in reserve

### Steps to Improve Your Buying Power
1. Get your income verified on Keyloom
2. Build your platform reputation score
3. Start with a smaller property to build payment history
4. Consider properties in growing markets for better ROI`,
      };
    }

    return {
      provider: this.provider,
      content: `I can help you find the right property. Here are some topics I can assist with:

- **Cash flow analysis** — Ask "Which properties are cash-flow positive?"
- **Affordability** — Ask "How much can I afford?"
- **Investment strategy** — Ask "What should I look for as an investor?"
- **Market insights** — Ask "What areas have the best deals?"

What would you like to know?`,
    };
  }

  private simulateDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }
}
