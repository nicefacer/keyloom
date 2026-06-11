export type PropertyVerificationResult = {
  verified: boolean;
  provider: string;
  verifiedAt: Date;
  details: {
    ownershipConfirmed: boolean;
    ownerName: string;
    liens: number;
    taxesCurrent: boolean;
    lastAssessedValue: number;
    zoningCompliant: boolean;
    titleClear: boolean;
  };
};

export interface PropertyVerificationService {
  verifyProperty(propertyId: string): Promise<PropertyVerificationResult>;
  getPropertyStatus(
    propertyId: string
  ): Promise<PropertyVerificationResult | null>;
}

export class MockPropertyVerification implements PropertyVerificationService {
  async verifyProperty(): Promise<PropertyVerificationResult> {
    await new Promise((r) => setTimeout(r, 2000));
    return {
      verified: true,
      provider: "mock-title-check",
      verifiedAt: new Date(),
      details: {
        ownershipConfirmed: true,
        ownerName: "Margaret Thompson",
        liens: 0,
        taxesCurrent: true,
        lastAssessedValue: 280000,
        zoningCompliant: true,
        titleClear: true,
      },
    };
  }

  async getPropertyStatus(): Promise<PropertyVerificationResult | null> {
    return null;
  }
}

export const propertyVerificationService: PropertyVerificationService =
  new MockPropertyVerification();
