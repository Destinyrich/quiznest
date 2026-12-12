import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currentUser } from "@/lib/auth";
import CreateQuizForm from "@/components/CreateQuizForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit quiz", robots: { index: false } };

export default async function Edit({ params }: { params: { id: string } }) {
  const u = await currentUser();
  if (!u) redirect("/login");
  const q = await prisma.quiz.findUnique({ where: { id: params.id } });
  if (!q || (q.creatorId !== u.id && u.role !== "ADMIN")) notFound();
  const isAdmin = u.role === "ADMIN";
  const note = isAdmin ? "Changes are saved immediately and the quiz keeps its current status and link."
    : q.status === "PENDING" ? "Your quiz is still waiting for review."
    : "Saving changes sends this quiz back for review, and it stays hidden until it is approved again.";
  return <CreateQuizForm note={note} initial={{ id: q.id, title: q.title, category: q.category, questions: q.questions as any }} />;
}
