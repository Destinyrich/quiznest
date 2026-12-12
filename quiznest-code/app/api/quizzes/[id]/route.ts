import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { currentUser } from "@/lib/auth";
import { notifyAdmin } from "@/lib/notify";
import { validateQuiz } from "@/lib/quizValidation";

// PATCH { title, category, questions }. Owner or admin only.
// Admin edits keep the current status. A creator's edit sends the quiz back to review.
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please log in first" }, { status: 401 });
  const quiz = await prisma.quiz.findUnique({ where: { id: params.id } });
  const isAdmin = user.role === "ADMIN";
  if (!quiz || (quiz.creatorId !== user.id && !isAdmin)) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const r = validateQuiz(await req.json().catch(() => null));
  if (r.error) return NextResponse.json({ error: r.error }, { status: 400 });
  const { title, category, questions } = r.data;

  const status = isAdmin ? quiz.status : "PENDING"; // slug stays the same so existing links keep working
  await prisma.quiz.update({ where: { id: quiz.id }, data: { title, category, questions, status } });
  if (!isAdmin && quiz.status !== "PENDING")
    await notifyAdmin("QUIZ", `Quiz edited, needs review: ${title}`, `${user.name} edited “${title}”. It is hidden until you approve it again.`);
  return NextResponse.json({ ok: true, status });
}
