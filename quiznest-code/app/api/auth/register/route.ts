import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { notifyAdmin } from "@/lib/notify";

export async function POST(req: Request) {
  const { email, name, password, ref } = await req.json();
  if (!email || !name || (password ?? "").length < 8) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  if (await prisma.user.findUnique({ where: { email } })) return NextResponse.json({ error: "Email taken" }, { status: 409 });

  const referrer = ref ? await prisma.user.findUnique({ where: { referralCode: ref } }) : null;
  const user = await prisma.user.create({ data: {
    email, name, passwordHash: await bcrypt.hash(password, 12),
    referralCode: randomBytes(4).toString("hex"), referredById: referrer?.id ?? null,
  }});
  const total = await prisma.user.count();
  await notifyAdmin("SIGNUP", `New signup: ${name}`,
    `${name} (${email}) just joined QuizNest.${referrer ? ` Invited by ${referrer.name}.` : ""} Total users: ${total}.`);
  return NextResponse.json({ id: user.id });
}
