import { prisma } from "./prisma";

export const CREATOR_SHARE = 0.3; // creators 30%, owner 70%

type Opts = { period: string; adsenseRevenueCents: number; referralPercent?: number; commit?: boolean };

/** Monthly payout calc. commit=false is a preview for the admin page. */
export async function runPayout({ period, adsenseRevenueCents, referralPercent = 10, commit = false }: Opts) {
  const [y, m] = period.split("-").map(Number);
  const from = new Date(Date.UTC(y, m - 1, 1)), to = new Date(Date.UTC(y, m, 1));

  const rows = await prisma.quizView.groupBy({
    by: ["creatorId"], where: { createdAt: { gte: from, lt: to } }, _count: { _all: true },
  });
  const totalViews = rows.reduce((s, r) => s + r._count._all, 0);
  if (!totalViews) throw new Error("No valid views in this period");

  const pool = Math.floor(adsenseRevenueCents * CREATOR_SHARE);
  const users = await prisma.user.findMany({
    where: { id: { in: rows.map((r) => r.creatorId) } },
    select: { id: true, email: true, referredById: true },
  });

  const lines = rows.map((r) => {
    const u = users.find((x) => x.id === r.creatorId)!;
    const views = r._count._all;
    const earnCents = Math.floor((pool * views) / totalViews);
    // Referral bonus is paid from the OWNER's 70%, not deducted from the referee
    const bonusCents = u.referredById ? Math.floor((earnCents * referralPercent) / 100) : 0;
    return { userId: u.id, email: u.email, views, earnCents, referrerId: u.referredById, bonusCents };
  });

  const creatorTotal = lines.reduce((s, l) => s + l.earnCents, 0);
  const bonusTotal = lines.reduce((s, l) => s + l.bonusCents, 0);
  const summary = { period, totalViews, poolCents: pool, creatorTotal, bonusTotal,
    ownerNetCents: adsenseRevenueCents - creatorTotal - bonusTotal, lines };

  if (commit) {
    await prisma.$transaction([
      prisma.payoutRun.create({ data: { period, adsenseRevenueCents, creatorPoolCents: pool, totalViews, referralPercent } }), // unique period = can't run twice
      prisma.transaction.createMany({ skipDuplicates: true, data: [
        ...lines.filter((l) => l.earnCents > 0).map((l) => ({
          key: `earn:${period}:${l.userId}`, userId: l.userId, type: "VIEW_EARNING" as const, amountCents: l.earnCents, period })),
        ...lines.filter((l) => l.bonusCents > 0).map((l) => ({
          key: `ref:${period}:${l.referrerId}:${l.userId}`, userId: l.referrerId!, type: "REFERRAL_BONUS" as const,
          amountCents: l.bonusCents, period, sourceUserId: l.userId })),
      ]}),
    ]);
  }
  return summary;
}
