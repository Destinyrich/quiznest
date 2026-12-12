import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Player from "@/components/Player";

export const metadata = { robots: { index: false } };

export default async function Play({ params }: { params: { slug: string } }) {
  const q = await prisma.quiz.findFirst({ where: { slug: params.slug, status: "PUBLISHED" } });
  if (!q) notFound();
  return <Player slug={q.slug} title={q.title} questions={q.questions as any} />; // no ads while playing
}
