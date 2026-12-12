import Link from "next/link";
import { prisma } from "@/lib/prisma";
import QuizCard from "@/components/QuizCard";
import AdSlot from "@/components/AdSlot";

export const revalidate = 60;

export default async function Home({ searchParams }: { searchParams: { q?: string; cat?: string } }) {
  const { q = "", cat = "" } = searchParams;
  const where = { status: "PUBLISHED" as const,
    ...(q && { title: { contains: q, mode: "insensitive" as const } }), ...(cat && { category: cat }) };
  const [quizzes, cats] = await Promise.all([
    prisma.quiz.findMany({ where, orderBy: { createdAt: "desc" }, take: 24,
      include: { creator: { select: { name: true } }, _count: { select: { views: true } } } }),
    prisma.quiz.groupBy({ by: ["category"], where: { status: "PUBLISHED" } }),
  ]);
  return (
    <>
      <section className="py-6">
        <h1 className="text-4xl font-extrabold">Test your knowledge. Earn as you create.</h1>
        <p className="mt-2 text-stone-500">Play free quizzes, or publish your own and earn a share of the ad revenue.</p>
        <form action="/" className="mt-4"><input name="q" defaultValue={q} placeholder="Search quizzes…"
          className="w-full rounded-xl border bg-white p-3" /></form>
      </section>
      <div className="mb-4 flex flex-wrap gap-2">
        {[{ category: "" }, ...cats].map((c) => (
          <Link key={c.category} href={c.category ? `/?cat=${encodeURIComponent(c.category)}` : "/"}
            className={`rounded-xl border px-3 py-1.5 text-sm ${cat === c.category ? "bg-violet-600 text-white" : "bg-white"}`}>
            {c.category || "All"}</Link>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((x) => <QuizCard key={x.id} q={x as any} />)}
        {!quizzes.length && <p className="text-stone-500">No quizzes found.</p>}
      </div>
      <AdSlot />
    </>
  );
}
