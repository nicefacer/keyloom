export type VerificationResult = {
  verified: boolean;
  provider: string;
  verifiedAt: Date;
  details: {
    fullName: string;
    dateOfBirth: string;
    addressMatch: boolean;
    idDocumentType: string;
    riskScore: "LOW" | "MEDIUM" | "HIGH";
  };
};

export interface IdentityVerificationService {
  verifyIdentity(data: {
    userId: string;
    fullName: string;
    dateOfBirth: string;
    ssn: string;
    address: string;
  }): Promise<VerificationResult>;
  getVerificationStatus(userId: string): Promise<VerificationResult | null>;
}

export class MockIdentityVerification implements IdentityVerificationService {
  async verifyIdentity(data: {
    userId: string;
    fullName: string;
    dateOfBirth: string;
    ssn: string;
    address: string;
  }): Promise<VerificationResult> {
    await new Promise((r) => setTimeout(r, 2000));
    return {
      verified: true,
      provider: "mock-persona",
      verifiedAt: new Date(),
      details: {
        fullName: data.fullName,
        dateOfBirth: data.dateOfBirth,
        addressMatch: true,
        idDocumentType: "DRIVERS_LICENSE",
        riskScore: "LOW",
      },
    };
  }

  async getVerificationStatus(): Promise<VerificationResult | null> {
    return null;
  }
}

export const identityService: IdentityVerificationService =
  new MockIdentityVerification();
