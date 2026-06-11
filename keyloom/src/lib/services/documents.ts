import { prisma } from "@/lib/prisma";

export type SigningRequest = {
  id: string;
  agreementId: string;
  status: "SENT" | "VIEWED" | "SIGNED";
  signerEmail: string;
  documentUrl: string;
  createdAt: string;
  signedAt?: string;
};

export interface DocumentService {
  createSigningRequest(params: {
    agreementId: string;
    signerEmail: string;
    signerName: string;
    documentName: string;
  }): Promise<SigningRequest>;

  getSigningStatus(agreementId: string): Promise<SigningRequest | null>;

  completeSignature(agreementId: string): Promise<SigningRequest>;
}

const signingStore = new Map<string, SigningRequest>();

class MockDocumentService implements DocumentService {
  async createSigningRequest(params: {
    agreementId: string;
    signerEmail: string;
    signerName: string;
    documentName: string;
  }): Promise<SigningRequest> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const request: SigningRequest = {
      id: `sig_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      agreementId: params.agreementId,
      status: "SENT",
      signerEmail: params.signerEmail,
      documentUrl: `/documents/mock/${params.agreementId}/agreement.pdf`,
      createdAt: new Date().toISOString(),
    };

    signingStore.set(params.agreementId, request);

    await prisma.agreement.update({
      where: { id: params.agreementId },
      data: {
        signingStatus: "SENT",
        status: "PENDING_SIGNATURES",
      },
    });

    const agreement = await prisma.agreement.findUnique({
      where: { id: params.agreementId },
      select: { sellerId: true, buyerId: true },
    });

    if (agreement) {
      await prisma.notification.createMany({
        data: [
          {
            userId: agreement.sellerId,
            type: "AGREEMENT_CREATED",
            title: "Agreement Sent for Signing",
            message: `The agreement for ${params.documentName} has been sent to ${params.signerName} for e-signature.`,
          },
          {
            userId: agreement.buyerId,
            type: "AGREEMENT_CREATED",
            title: "Agreement Ready to Sign",
            message: `Please review and sign the agreement for ${params.documentName}.`,
          },
        ],
      });
    }

    return request;
  }

  async getSigningStatus(agreementId: string): Promise<SigningRequest | null> {
    const stored = signingStore.get(agreementId);
    if (stored) return stored;

    const agreement = await prisma.agreement.findUnique({
      where: { id: agreementId },
      select: { signingStatus: true, buyerId: true },
    });

    if (!agreement?.signingStatus) return null;

    const buyer = await prisma.user.findUnique({
      where: { id: agreement.buyerId },
      select: { email: true },
    });

    return {
      id: `sig_existing_${agreementId}`,
      agreementId,
      status: agreement.signingStatus as "SENT" | "VIEWED" | "SIGNED",
      signerEmail: buyer?.email || "",
      documentUrl: `/documents/mock/${agreementId}/agreement.pdf`,
      createdAt: new Date().toISOString(),
    };
  }

  async completeSignature(agreementId: string): Promise<SigningRequest> {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const existing = signingStore.get(agreementId);

    const signed: SigningRequest = {
      id: existing?.id || `sig_${Date.now()}`,
      agreementId,
      status: "SIGNED",
      signerEmail: existing?.signerEmail || "",
      documentUrl: existing?.documentUrl || `/documents/mock/${agreementId}/agreement.pdf`,
      createdAt: existing?.createdAt || new Date().toISOString(),
      signedAt: new Date().toISOString(),
    };

    signingStore.set(agreementId, signed);

    await prisma.agreement.update({
      where: { id: agreementId },
      data: {
        signingStatus: "SIGNED",
        status: "ACTIVE",
        startDate: new Date(),
      },
    });

    const agreement = await prisma.agreement.findUnique({
      where: { id: agreementId },
      include: { property: true },
    });

    if (agreement) {
      await prisma.notification.createMany({
        data: [
          {
            userId: agreement.sellerId,
            type: "AGREEMENT_SIGNED",
            title: "Agreement Signed!",
            message: `The agreement for ${agreement.property.title} has been fully executed. Payments will begin on the 1st of next month.`,
          },
          {
            userId: agreement.buyerId,
            type: "AGREEMENT_SIGNED",
            title: "Agreement Signed!",
            message: `You've signed the agreement for ${agreement.property.title}. Your first payment is due on the 1st of next month.`,
          },
        ],
      });

      await prisma.document.create({
        data: {
          userId: agreement.buyerId,
          propertyId: agreement.propertyId,
          type: "CONTRACT",
          name: `Signed Agreement - ${agreement.property.title}`,
          url: signed.documentUrl,
          fileSize: 245000,
          mimeType: "application/pdf",
        },
      });
    }

    return signed;
  }
}

export const documentService: DocumentService = new MockDocumentService();
