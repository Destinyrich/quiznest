import { prisma } from "@/lib/prisma";
import { usd } from "@/lib/auth";
import { getActivity } from "@/lib/activity";
import ActivityFeed from "@/components/admin/ActivityFeed";
import Link from "next/link";

async function daily(table: "User" | "QuizView") {
  const since = new Date(Date.now() - 6 * 864e5); since.setUTCHours(0, 0, 0, 0);
  const rows: any[] = table === "User"
    ? await prisma.$queryRaw`SELECT to_char("createdAt",'YYYY-MM-DD') d, count(*)::int c FROM "User" WHERE "createdAt" >= ${since} GROUP BY 1`
    : await prisma.$queryRaw`SELECT to_char("createdAt",'YYYY-MM-DD') d, count(*)::int c FROM "QuizView" WHERE "createdAt" >= ${since} GROUP BY 1`;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(since.getTime() + i * 864e5).toISOString().slice(0, 10);
    return { d: d.slice(5), c: rows.find((r) => r.d === d)?.c ?? 0 };
  });
}

function Bars({ title, data, color }: { title: string; data: { d: string; c: number }[]; color: string }) {
  const max = Math.max(1, ...data.map((x) => x.c));
  return (
    <div className="rounded-2xl border bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold text-stone-600">{title}</h3>
      <div className="flex h-32 items-end gap-2">
        {data.map((x) => (
          <div key={x.d} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[10px] text-stone-500">{x.c}</span>
            <div className={`w-full rounded-t ${color}`} style={{ height: `${(x.c / max) * 100}%`, minHeight: 2 }} />
            <span className="text-[10px] text-stone-400">{x.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function Overview() {
  const day = new Date(Date.now() - 864e5), d30 = new Date(Date.now() - 30 * 864e5);
  const [users, newToday, views30, pendingQ, pendW, owed, signups, views, recent] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: day } } }),
    prisma.quizView.count({ where: { createdAt: { gte: d30 } } }),
    prisma.quiz.count({ where: { status: "PENDING" } }),
    prisma.withdrawal.aggregate({ where: { status: { in: ["PENDING", "APPROVED"] } }, _sum: { amountCents: true }, _count: true }),
    prisma.transaction.aggregate({ _sum: { amountCents: true } }),
    daily("User"), daily("QuizView"), getActivity(undefined, 8),
  ]);
  const cards = [
    ["Total users", users.toLocaleString(), `${newToday} in the last 24h`],
    ["Valid views (30 days)", views30.toLocaleString(), "counted once per visitor/day"],
    ["Pending withdrawals", usd(pendW._sum.amountCents ?? 0), `${pendW._count} request(s)`],
    ["Total user balances", usd(owed._sum.amountCents ?? 0), "owed to creators"],
    ["Quizzes awaiting review", String(pendingQ), "status PENDING"],
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Overview</h1>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([l, v, s]) => (
          <div key={l} className="rounded-2xl border bg-white p-4"><small className="text-stone-500">{l}</small><b className="block text-3xl">{v}</b><small className="text-stone-400">{s}</small></div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2"><Bars title="Signups, last 7 days" data={signups} color="bg-blue-500" /><Bars title="Valid views, last 7 days" data={views} color="bg-violet-500" /></div>
      <section className="rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-3"><h2 className="font-bold">Latest activity</h2><Link href="/admin/activity" className="text-sm text-violet-600">View all →</Link></div>
        <ActivityFeed items={recent} />
      </section>
    </div>
  );
}
