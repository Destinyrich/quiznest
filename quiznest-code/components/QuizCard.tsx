import Link from "next/link";
export default function QuizCard({ q }: { q: { slug: string; title: string; category: string; creator: { name: string }; _count: { views: number }; questions: any } }) {
  return (
    <Link href={`/quiz/${q.slug}`} className="block rounded-2xl border bg-white p-4 hover:border-violet-500">
      <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-700">{q.category}</span>
      <h3 className="mt-2 font-bold">{q.title}</h3>
      <p className="text-sm text-stone-500">{(q.questions as any[]).length} questions · {q._count.views.toLocaleString()} plays</p>
      <small className="text-stone-400">by {q.creator.name}</small>
    </Link>
  );
}
