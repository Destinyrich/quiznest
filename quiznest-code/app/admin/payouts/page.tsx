import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currentUser, usd } from "@/lib/auth";
import { PayoutRunner, WAction } from "@/components/Widgets";

export const dynamic = "force-dynamic";

export default async function AdminPayouts() {
  const u = await currentUser();
  if (u?.role !== "ADMIN") redirect("/");
  const wds = await prisma.withdrawal.findMany({ where: { status: { in: ["PENDING", "APPROVED"] } },
    orderBy: { createdAt: "asc" }, include: { user: { select: { email: true } } } });
  return (
    <div className="space-y-10">
      <section><h1 className="mb-4 text-3xl font-extrabold">Monthly payout run</h1><PayoutRunner /></section>
      <section><h2 className="mb-3 text-2xl font-bold">Withdrawal requests</h2>
        <div className="overflow-x-auto rounded-xl border bg-white"><table className="w-full min-w-[560px] text-sm">
          <thead><tr className="text-left text-stone-500"><th className="p-3">User</th><th>Amount</th><th>Method / details</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{wds.map((w) => <tr key={w.id} className="border-t"><td className="p-3">{w.user.email}</td><td>{usd(w.amountCents)}</td>
            <td>{w.method}: {w.accountDetails}</td><td>{w.status}</td><td><WAction id={w.id} status={w.status} /></td></tr>)}
            {!wds.length && <tr><td className="p-3 text-stone-500" colSpan={5}>Nothing pending.</td></tr>}</tbody></table></div></section>
    </div>
  );
}
