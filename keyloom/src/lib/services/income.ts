export type IncomeResult = {
  verified: boolean;
  provider: string;
  verifiedAt: Date;
  details: {
    annualIncome: number;
    monthlyIncome: number;
    employer: string;
    employmentStatus: "EMPLOYED" | "SELF_EMPLOYED" | "RETIRED" | "UNEMPLOYED";
    incomeStability: "STABLE" | "VARIABLE" | "DECLINING";
    debtToIncomeRatio: number;
  };
};

export interface IncomeVerificationService {
  verifyIncome(data: {
    userId: string;
    plaidToken?: string;
  }): Promise<IncomeResult>;
  getIncomeStatus(userId: string): Promise<IncomeResult | null>;
}

export class MockIncomeVerification implements IncomeVerificationService {
  async verifyIncome(_data: {
    userId: string;
    plaidToken?: string;
  }): Promise<IncomeResult> {
    await new Promise((r) => setTimeout(r, 1500));
    return {
      verified: true,
      provider: "mock-plaid",
      verifiedAt: new Date(),
      details: {
        annualIncome: 72000,
        monthlyIncome: 6000,
        employer: "Acme Corp",
        employmentStatus: "EMPLOYED",
        incomeStability: "STABLE",
        debtToIncomeRatio: 0.28,
      },
    };
  }

  async getIncomeStatus(): Promise<IncomeResult | null> {
    return null;
  }
}

export const incomeService: IncomeVerificationService =
  new MockIncomeVerification();
