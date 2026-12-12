import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { currentUser } from "@/lib/auth";
import { notifyAdmin } from "@/lib/notify";
import { makeSlug, validateQuiz } from "@/lib/quizValidation";

// POST { title, category, questions: [{ q, options[], answerIndex }] }
// Quizzes from normal users start as PENDING and need admin approval. Admin quizzes publish immediately.
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please log in first" }, { status: 401 });

  const r = validateQuiz(await req.json().catch(() => null));
  if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
  const { title, category, questions } = r.data;

  const isAdmin = user.role === "ADMIN";
  const pending = await prisma.quiz.count({ where: { creatorId: user.id, status: "PENDING" } });
  if (!isAdmin && pending >= 10) return NextResponse.json({ error: "You already have 10 quizzes waiting for review. Please wait for them to be reviewed." }, { status: 429 });

  const quiz = await prisma.quiz.create({
    data: { title, category, questions, status: isAdmin ? "PUBLISHED" : "PENDING", creatorId: user.id, slug: makeSlug(title) },
  });
  if (!isAdmin) await notifyAdmin("QUIZ", `New quiz to review: ${title}`, `${user.name} submitted “${title}” (${category}, ${questions.length} questions). Review it in the admin area.`);
  return NextResponse.json({ id: quiz.id, slug: quiz.slug, status: quiz.status });
}
