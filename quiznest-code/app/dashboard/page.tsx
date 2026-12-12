import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currentUser, balanceOf, usd } from "@/lib/auth";
import { CopyButton, WithdrawForm } from "@/components/Widgets";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const u = await currentUser();
  if (!u) redirect("/login");
  const month = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const [bal, views, txs, refs, wds, myQuizzes] = await Promise.all([
    balanceOf(u.id),
    prisma.quizView.count({ where: { creatorId: u.id, createdAt: { gte: month } } }),
    prisma.transaction.findMany({ where: { userId: u.id }, orderBy: { createdAt: "desc" }, take: 15 }),
    prisma.user.findMany({ where: { referredById: u.id }, select: { name: true, createdAt: true } }),
    prisma.withdrawal.findMany({ where: { userId: u.id }, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.quiz.findMany({ where: { creatorId: u.id }, orderBy: { createdAt: "desc" }, take: 20 }),
  ]);
  const link = `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/signup?ref=${u.referralCode}`;
  const th = "p-3 text-left text-stone-500";
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-extrabold">Hi {u.name}</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-4"><small className="text-stone-500">Balance</small><b className="block text-2xl">{usd(bal)}</b></div>
        <div className="rounded-xl border bg-white p-4"><small className="text-stone-500">Valid views this month</small><b className="block text-2xl">{views.toLocaleString()}</b></div>
        <div className="rounded-xl border bg-white p-4"><small className="text-stone-500">People you invited</small><b className="block text-2xl">{refs.length}</b></div>
      </div>
      <section>
        <div className="mb-2 flex items-center justify-between"><h2 className="text-xl font-bold">Your quizzes</h2>
          <Link href="/create" className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white">+ Create a quiz</Link></div>
        <ul className="divide-y rounded-xl border bg-white text-sm">
          {myQuizzes.map((x) => (
            <li key={x.id} className="flex items-center justify-between p-3">
              {x.status === "PUBLISHED" ? <Link href={`/quiz/${x.slug}`} className="text-violet-600">{x.title}</Link> : <span>{x.title}</span>}
              <span><Link href={`/edit/${x.id}`} className="mr-3 text-violet-600">Edit</Link><span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs">{x.status === "PENDING" ? "In review" : x.status.charAt(0) + x.status.slice(1).toLowerCase()}</span></span>
            </li>))}
          {!myQuizzes.length && <li className="p-3 text-stone-500">You have not created any quizzes yet.</li>}
        </ul>
      </section>
      <section><h2 className="mb-2 text-xl font-bold">Your referral link</h2>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4"><code className="break-all text-sm">{link}</code><CopyButton text={link} /></div></section>
      <section><h2 className="mb-2 text-xl font-bold">Withdraw</h2><WithdrawForm balanceCents={bal} />
        <ul className="mt-3 text-sm text-stone-600">{wds.map((w) => <li key={w.id}>{w.createdAt.toDateString()} · {usd(w.amountCents)} · {w.status}</li>)}</ul></section>
      <section><h2 className="mb-2 text-xl font-bold">Recent transactions</h2>
        <div className="overflow-x-auto rounded-xl border bg-white"><table className="w-full min-w-[420px] text-sm">
          <thead><tr><th className={th}>Date</th><th className={th}>Type</th><th className={th}>Amount</th></tr></thead>
          <tbody>{txs.map((t) => <tr key={t.id} className="border-t"><td className="p-3">{t.createdAt.toDateString()}</td><td>{t.type.replace("_", " ")}</td><td>{usd(t.amountCents)}</td></tr>)}</tbody></table></div></section>
    </div>
  );
}
