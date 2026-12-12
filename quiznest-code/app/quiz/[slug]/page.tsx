import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import AdSlot from "@/components/AdSlot";
import TrackView from "@/components/TrackView";

const get = (slug: string) => prisma.quiz.findFirst({ where: { slug, status: "PUBLISHED" },
  include: { creator: { select: { name: true } }, _count: { select: { views: true } } } });

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const q = await get(params.slug);
  return q ? { title: q.title, description: `Take the ${q.title} quiz (${q.category}) for free.` } : {};
}

export default async function QuizPage({ params }: { params: { slug: string } }) {
  const q = await get(params.slug);
  if (!q) notFound();
  return (
    <article className="max-w-2xl">
      <TrackView quizId={q.id} />
      <Link href="/" className="text-sm text-stone-500">← All quizzes</Link>
      <h1 className="mt-3 text-3xl font-extrabold">{q.title}</h1>
      <p className="text-stone-500">{q.category} · by {q.creator.name} · {(q.questions as any[]).length} questions · {q._count.views.toLocaleString()} plays</p>
      <p className="mt-4">Answer each question one at a time. Your score and a full answer review appear at the end.</p>
      <AdSlot />
      <div className="h-6" />{/* keep ads well clear of the button */}
      <Link href={`/quiz/${q.slug}/play`} className="inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white">Start quiz</Link>
      <div className="h-10" />
      <AdSlot />
    </article>
  );
}
