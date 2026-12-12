import { getServerSession } from "next-auth";
import { authOptions } from "./authOptions";
import { prisma } from "./prisma";

export async function currentUser() {
  const s = await getServerSession(authOptions);
  return s?.user?.email ? prisma.user.findUnique({ where: { email: s.user.email } }) : null;
}
export async function requireUser() {
  const u = await currentUser();
  if (!u) throw new Response("Unauthorized", { status: 401 });
  return u;
}
export async function requireAdmin() {
  const u = await requireUser();
  if (u.role !== "ADMIN") throw new Response("Forbidden", { status: 403 });
  return u;
}
export const balanceOf = async (userId: string, db: any = prisma) =>
  (await db.transaction.aggregate({ where: { userId }, _sum: { amountCents: true } }))._sum.amountCents ?? 0;
export const usd = (c: number) => "$" + (c / 100).toFixed(2);
