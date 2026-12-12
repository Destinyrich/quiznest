import type { Item } from "@/lib/activity";
const style: Record<string, string> = {
  signup: "bg-blue-100 text-blue-700", quiz: "bg-violet-100 text-violet-700",
  withdrawal: "bg-amber-100 text-amber-700", credit: "bg-green-100 text-green-700",
};
export default function ActivityFeed({ items }: { items: Item[] }) {
  if (!items.length) return <p className="p-4 text-sm text-stone-500">No activity yet.</p>;
  return (
    <ul className="divide-y">
      {items.map((i, k) => (
        <li key={k} className="flex items-start gap-3 p-3 text-sm">
          <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${style[i.kind]}`}>{i.kind}</span>
          <span className="min-w-0 flex-1">{i.text}</span>
          <time className="shrink-0 text-xs text-stone-400">{i.at.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time>
        </li>
      ))}
    </ul>
  );
}
