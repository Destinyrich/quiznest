import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { prisma } from "@/lib/prisma";

// Call once from the quiz landing page. Counts max 1 valid view per visitor/quiz/day.
export async function POST(req: Request) {
  const { quizId } = await req.json();
  const ua = req.headers.get("user-agent") ?? "";
  if (/bot|crawl|spider|headless|curl|python/i.test(ua)) return NextResponse.json({ counted: false });

  const quiz = await prisma.quiz.findFirst({ where: { id: quizId, status: "PUBLISHED" } });
  if (!quiz) return NextResponse.json({ counted: false });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0";
  const day = new Date().toISOString().slice(0, 10);
  const visitorHash = createHash("sha256").update(`${ip}|${ua}|${day}|${process.env.VIEW_SALT}`).digest("hex");

  const r = await prisma.quizView.createMany({ skipDuplicates: true,
    data: [{ quizId, creatorId: quiz.creatorId, visitorHash, day }] });
  return NextResponse.json({ counted: r.count === 1 });
}
