import { prisma } from "@/lib/prisma";
import MarkRead from "@/components/admin/MarkRead";

export default async function Notifications() {
  const list = await prisma.notification.findMany({ orderBy: { createdAt: "desc" }, take: 60 });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between"><h1 className="text-3xl font-extrabold">Notifications</h1><MarkRead /></div>
      <div className="divide-y rounded-2xl border bg-white">
        {list.map((n) => (
          <div key={n.id} className={`flex gap-3 p-4 ${n.read ? "" : "bg-violet-50"}`}>
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${n.read ? "bg-stone-300" : "bg-violet-600"}`} />
            <div className="min-w-0 flex-1"><b className="block">{n.title}</b><p className="text-sm text-stone-600">{n.body}</p></div>
            <time className="shrink-0 text-xs text-stone-400">{n.createdAt.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time>
          </div>))}
        {!list.length && <p className="p-4 text-sm text-stone-500">No notifications yet. New signups will show here.</p>}
      </div>
    </div>
  );
}
