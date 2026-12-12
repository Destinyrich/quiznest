import { prisma } from "./prisma";
import { usd } from "./auth";

export type Item = { at: Date; kind: "signup" | "quiz" | "withdrawal" | "credit"; text: string };

export async function getActivity(kind?: string, take = 40): Promise<Item[]> {
  const w = (k: string) => !kind || kind === k;
  const [u, q, wd, tx] = await Promise.all([
    w("signup") ? prisma.user.findMany({ orderBy: { createdAt: "desc" }, take, include: { referredBy: { select: { name: true } } } }) : [],
    w("quiz") ? prisma.quiz.findMany({ orderBy: { createdAt: "desc" }, take, include: { creator: { select: { name: true } } } }) : [],
    w("withdrawal") ? prisma.withdrawal.findMany({ orderBy: { createdAt: "desc" }, take, include: { user: { select: { name: true } } } }) : [],
    w("credit") ? prisma.transaction.findMany({ where: { type: { in: ["VIEW_EARNING", "REFERRAL_BONUS"] } }, orderBy: { createdAt: "desc" }, take,
      include: { user: { select: { name: true } } } }) : [],
  ]) as any[];
  const items: Item[] = [
    ...u.map((x: any) => ({ at: x.createdAt, kind: "signup", text: `${x.name} signed up${x.referredBy ? ` (invited by ${x.referredBy.name})` : ""}` })),
    ...q.map((x: any) => ({ at: x.createdAt, kind: "quiz", text: `${x.creator.name} submitted “${x.title}” (${x.status})` })),
    ...wd.map((x: any) => ({ at: x.createdAt, kind: "withdrawal", text: `${x.user.name} requested ${usd(x.amountCents)} (${x.status})` })),
    ...tx.map((x: any) => ({ at: x.createdAt, kind: "credit", text: `${x.user.name} was credited ${usd(x.amountCents)} (${x.type === "REFERRAL_BONUS" ? "referral bonus" : "view earnings"})` })),
  ];
  return items.sort((a, b) => +b.at - +a.at).slice(0, take);
}
