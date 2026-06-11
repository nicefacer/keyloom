import { prisma } from "@/lib/prisma";

export type DefaultCheckResult = {
  agreementId: string;
  status: "CURRENT" | "GRACE_PERIOD" | "NOTICE_SENT" | "DEFAULTED" | "TERMINATED";
  daysOverdue: number;
  missedPayments: number;
  action: string | null;
};

export async function checkForDefaults(): Promise<DefaultCheckResult[]> {
  const activeAgreements = await prisma.agreement.findMany({
    where: { status: "ACTIVE" },
    include: {
      payments: { orderBy: { dueDate: "desc" } },
      property: true,
    },
  });

  const results: DefaultCheckResult[] = [];
  const now = new Date();

  for (const agreement of activeAgreements) {
    const overduePayments = agreement.payments.filter(
      (p) =>
        (p.status === "PENDING" || p.status === "SCHEDULED") &&
        new Date(p.dueDate) < now
    );

    if (overduePayments.length === 0) {
      results.push({
        agreementId: agreement.id,
        status: "CURRENT",
        daysOverdue: 0,
        missedPayments: 0,
        action: null,
      });
      continue;
    }

    const oldestOverdue = overduePayments[overduePayments.length - 1];
    const daysOverdue = Math.floor(
      (now.getTime() - new Date(oldestOverdue.dueDate).getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const gracePeriod = agreement.gracePeriodDays || 15;

    let status: DefaultCheckResult["status"];
    let action: string | null = null;

    if (daysOverdue <= gracePeriod) {
      status = "GRACE_PERIOD";
      action = `Payment overdue by ${daysOverdue} days. Grace period ends in ${gracePeriod - daysOverdue} days.`;
    } else if (daysOverdue <= gracePeriod + 30) {
      status = "NOTICE_SENT";
      action = "Default notice issued. Buyer has 30 days to cure.";

      if (!agreement.defaultNoticeDate) {
        await prisma.agreement.update({
          where: { id: agreement.id },
          data: { defaultNoticeDate: now },
        });
      }
    } else if (daysOverdue <= gracePeriod + 60) {
      status = "DEFAULTED";
      action = "Agreement in default. Awaiting cure or termination.";
    } else {
      status = "TERMINATED";
      action = "Agreement terminated. Property relisted.";

      await prisma.agreement.update({
        where: { id: agreement.id },
        data: { status: "TERMINATED" },
      });
      await prisma.property.update({
        where: { id: agreement.propertyId },
        data: { status: "ACTIVE" },
      });
    }

    for (const p of overduePayments) {
      if (p.status !== "MISSED") {
        await prisma.payment.update({
          where: { id: p.id },
          data: { status: "MISSED" },
        });
      }
    }

    results.push({
      agreementId: agreement.id,
      status,
      daysOverdue,
      missedPayments: overduePayments.length,
      action,
    });
  }

  return results;
}
