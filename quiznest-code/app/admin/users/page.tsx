import { prisma } from "@/lib/prisma";
import { usd } from "@/lib/auth";

export default async function Users({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q ?? "";
  const users = await prisma.user.findMany({
    where: q ? { OR: [{ email: { contains: q, mode: "insensitive" } }, { name: { contains: q, mode: "insensitive" } }] } : {},
    orderBy: { createdAt: "desc" }, take: 100,
    include: { referredBy: { select: { name: true } }, _count: { select: { quizzes: true, referrals: true } } },
  });
  const bal = await prisma.transaction.groupBy({ by: ["userId"], where: { userId: { in: users.map((u) => u.id) } }, _sum: { amountCents: true } });
  const th = "p-3 text-left font-semibold text-stone-500";
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold">Users</h1>
      <form action="/admin/users"><input name="q" defaultValue={q} placeholder="Search name or email…" className="w-full max-w-sm rounded-xl border bg-white p-3" /></form>
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[720px] text-sm">
          <thead><tr><th className={th}>User</th><th className={th}>Joined</th><th className={th}>Quizzes</th><th className={th}>Invited</th><th className={th}>Referred by</th><th className={th}>Balance</th><th className={th}>Role</th></tr></thead>
          <tbody>{users.map((u) => (
            <tr key={u.id} className="border-t">
              <td className="p-3"><b>{u.name}</b><br /><span className="text-xs text-stone-500">{u.email}</span></td>
              <td>{u.createdAt.toLocaleDateString("en-GB")}</td><td>{u._count.quizzes}</td><td>{u._count.referrals}</td>
              <td>{u.referredBy?.name ?? "—"}</td><td>{usd(bal.find((b) => b.userId === u.id)?._sum.amountCents ?? 0)}</td>
              <td><span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs">{u.role}</span></td>
            </tr>))}
            {!users.length && <tr><td colSpan={7} className="p-4 text-stone-500">No users found.</td></tr>}</tbody>
        </table>
      </div>
    </div>
  );
}
