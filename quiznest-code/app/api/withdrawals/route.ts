import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUser, balanceOf } from "@/lib/auth";

const MIN_CENTS = 1000; // $10 minimum

export async function POST(req: Request) {
  const user = await requireUser();
  const { amountCents, method, accountDetails } = await req.json();
  if (!Number.isInteger(amountCents) || amountCents < MIN_CENTS || !method || !accountDetails)
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  try {
    const w = await prisma.$transaction(async (tx) => {
      if ((await balanceOf(user.id, tx)) < amountCents) throw new Error("INSUFFICIENT");
      const w = await tx.withdrawal.create({ data: { userId: user.id, amountCents, method, accountDetails } });
      // Hold funds immediately so they can't be requested twice
      await tx.transaction.create({ data: { key: `hold:${w.id}`, userId: user.id, type: "WITHDRAWAL_HOLD", amountCents: -amountCents } });
      return w;
    }, { isolationLevel: "Serializable" });
    return NextResponse.json(w);
  } catch (e: any) {
    if (e.message === "INSUFFICIENT") return NextResponse.json({ error: "Insufficient balance" }, { status: 400 });
    throw e;
  }
}
