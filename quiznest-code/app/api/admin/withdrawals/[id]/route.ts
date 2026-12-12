import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// PATCH { action: "approve" | "paid" | "reject" }
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  await requireAdmin();
  const { action } = await req.json();
  const w = await prisma.withdrawal.findUnique({ where: { id: params.id } });
  if (!w) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (action === "approve" && w.status === "PENDING")
    return NextResponse.json(await prisma.withdrawal.update({ where: { id: w.id }, data: { status: "APPROVED" } }));
  if (action === "paid" && w.status === "APPROVED")
    return NextResponse.json(await prisma.withdrawal.update({ where: { id: w.id }, data: { status: "PAID", processedAt: new Date() } }));
  if (action === "reject" && (w.status === "PENDING" || w.status === "APPROVED")) {
    const [u] = await prisma.$transaction([
      prisma.withdrawal.update({ where: { id: w.id }, data: { status: "REJECTED", processedAt: new Date() } }),
      prisma.transaction.create({ data: { key: `refund:${w.id}`, userId: w.userId, type: "WITHDRAWAL_REFUND", amountCents: w.amountCents } }),
    ]);
    return NextResponse.json(u);
  }
  return NextResponse.json({ error: "Invalid transition" }, { status: 400 });
}
