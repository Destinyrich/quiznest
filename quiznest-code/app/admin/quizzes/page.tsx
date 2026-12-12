import Link from "next/link";
import { prisma } from "@/lib/prisma";
import QuizAction from "@/components/admin/QuizAction";

const STATUSES = ["PENDING", "PUBLISHED", "REJECTED"] as const;

export default async function AdminQuizzes({ searchParams }: { searchParams: { status?: string } }) {
  const status = (STATUSES as readonly string[]).includes(searchParams.status ?? "") ? (searchParams.status as (typeof STATUSES)[number]) : "PENDING";
  const quizzes = await prisma.quiz.findMany({ where: { status }, orderBy: { createdAt: "desc" }, take: 50, include: { creator: { select: { name: true, email: true } } } });
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold">Quizzes</h1>
      <div className="flex gap-2">
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin/quizzes?status=${s}`} className={`rounded-xl border px-3 py-1.5 text-sm ${s === status ? "bg-violet-600 text-white" : "bg-white"}`}>{s.charAt(0) + s.slice(1).toLowerCase()}</Link>
        ))}
      </div>
      {quizzes.map((q) => {
        const qs = q.questions as { q: string; options: string[]; answerIndex: number }[];
        return (
          <div key={q.id} className="rounded-2xl border bg-white p-4">
            <b>{q.title}</b> <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-700">{q.category}</span>
            <p className="text-sm text-stone-500">by {q.creator.name} ({q.creator.email}) · {qs.length} questions · {q.createdAt.toLocaleDateString("en-GB")}</p>
            <details className="mt-2 text-sm">
              <summary className="cursor-pointer text-violet-600">Read questions</summary>
              <ol className="mt-2 list-decimal space-y-2 pl-5">
                {qs.map((x, i) => (
                  <li key={i}>{x.q}
                    <ul className="ml-1 text-stone-600">{x.options.map((o, j) => <li key={j}>{j === x.answerIndex ? "✓ " : "– "}{o}</li>)}</ul>
                  </li>
                ))}
              </ol>
            </details>
            <div className="flex items-center"><QuizAction id={q.id} status={q.status} /><Link href={`/edit/${q.id}`} className="mt-2 rounded-lg border px-3 py-1 text-xs">Edit</Link></div>
          </div>
        );
      })}
      {!quizzes.length && <p className="text-stone-500">No {status.toLowerCase()} quizzes.</p>}
    </div>
  );
}
