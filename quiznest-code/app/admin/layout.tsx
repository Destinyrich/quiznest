import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currentUser } from "@/lib/auth";
import AdminNav from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const u = await currentUser();
  if (u?.role !== "ADMIN") redirect("/");
  const unread = await prisma.notification.count({ where: { read: false } });
  return (
    <div className="grid gap-6 md:grid-cols-[210px_1fr]">
      <aside className="rounded-2xl border bg-white p-3 md:sticky md:top-20 md:self-start">
        <p className="mb-2 px-3 text-xs font-bold uppercase tracking-widest text-stone-400">Admin</p>
        <AdminNav unread={unread} />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
