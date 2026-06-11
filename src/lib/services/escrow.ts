export type EscrowStatus = {
  id: string;
  agreementId: string;
  amount: number;
  status: "HELD" | "RELEASED" | "DISPUTED" | "REFUNDED";
  createdAt: Date;
  releasedAt: Date | null;
  description: string;
};

export interface EscrowService {
  createEscrow(data: {
    agreementId: string;
    amount: number;
    description: string;
  }): Promise<EscrowStatus>;
  releaseEscrow(escrowId: string): Promise<EscrowStatus>;
  getEscrowForAgreement(agreementId: string): Promise<EscrowStatus[]>;
}

const escrowStore: EscrowStatus[] = [];

export class MockEscrowService implements EscrowService {
  async createEscrow(data: {
    agreementId: string;
    amount: number;
    description: string;
  }): Promise<EscrowStatus> {
    const escrow: EscrowStatus = {
      id: `esc_${Date.now()}`,
      agreementId: data.agreementId,
      amount: data.amount,
      status: "HELD",
      createdAt: new Date(),
      releasedAt: null,
      description: data.description,
    };
    escrowStore.push(escrow);
    return escrow;
  }

  async releaseEscrow(escrowId: string): Promise<EscrowStatus> {
    const escrow = escrowStore.find((e) => e.id === escrowId);
    if (!escrow) throw new Error("Escrow not found");
    escrow.status = "RELEASED";
    escrow.releasedAt = new Date();
    return escrow;
  }

  async getEscrowForAgreement(agreementId: string): Promise<EscrowStatus[]> {
    return escrowStore.filter((e) => e.agreementId === agreementId);
  }
}

export const escrowService: EscrowService = new MockEscrowService();
