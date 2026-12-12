import Link from "next/link";
import { getActivity } from "@/lib/activity";
import ActivityFeed from "@/components/admin/ActivityFeed";

const kinds = [["", "All"], ["signup", "Signups"], ["quiz", "Quizzes"], ["withdrawal", "Withdrawals"], ["credit", "Credits"]];

export default async function Activity({ searchParams }: { searchParams: { kind?: string } }) {
  const kind = searchParams.kind ?? "";
  const items = await getActivity(kind || undefined, 80);
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold">All activity</h1>
      <div className="flex flex-wrap gap-2">
        {kinds.map(([k, l]) => (
          <Link key={k} href={k ? `/admin/activity?kind=${k}` : "/admin/activity"}
            className={`rounded-xl border px-3 py-1.5 text-sm ${kind === k ? "bg-violet-600 text-white" : "bg-white"}`}>{l}</Link>
        ))}
      </div>
      <div className="rounded-2xl border bg-white"><ActivityFeed items={items} /></div>
    </div>
  );
}
