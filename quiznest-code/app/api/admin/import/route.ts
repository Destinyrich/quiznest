import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { parseImport } from "@/lib/importParser";
import { makeSlug } from "@/lib/quizValidation";

// POST { text, commit }  commit=false -> preview only. Everything is checked first; if anything is wrong, nothing is imported.
export async function POST(req: Request) {
  let admin;
  try { admin = await requireAdmin(); } catch (e) { if (e instanceof Response) return e; throw e; }

  const { text, commit } = await req.json().catch(() => ({}));
  if (typeof text !== "string" || !text.trim()) return NextResponse.json({ errors: ["Paste your quizzes or choose a file first."] }, { status: 400 });
  if (text.length > 2_000_000) return NextResponse.json({ errors: ["File is too large."] }, { status: 413 });

  const { quizzes, errors } = parseImport(text);
  if (errors.length) return NextResponse.json({ errors: errors.slice(0, 30) }, { status: 400 });

  const existing = new Set((await prisma.quiz.findMany({ select: { title: true } })).map((q) => q.title.toLowerCase()));
  const items = quizzes.map((q) => ({ title: q.title, category: q.category, questions: q.questions.length, duplicate: existing.has(q.title.toLowerCase()) }));
  if (!commit) return NextResponse.json({ items });

  const fresh = quizzes.filter((q) => !existing.has(q.title.toLowerCase()));
  if (fresh.length)
    await prisma.quiz.createMany({ data: fresh.map((q) => ({ title: q.title, category: q.category, questions: q.questions, status: "PUBLISHED" as const, creatorId: admin.id, slug: makeSlug(q.title) })) });
  return NextResponse.json({ created: fresh.length, skipped: quizzes.length - fresh.length });
}
