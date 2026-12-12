"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [["/admin", "Overview"], ["/admin/activity", "Activity"], ["/admin/users", "Users"], ["/admin/quizzes", "Quizzes"], ["/create", "+ Add a quiz"], ["/admin/import", "Import quizzes"],
  ["/admin/payouts", "Payouts & withdrawals"], ["/admin/notifications", "Notifications"]];

export default function AdminNav({ unread }: { unread: number }) {
  const p = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {items.map(([h, l]) => {
        const on = h === "/admin" ? p === h : p.startsWith(h);
        return (
          <Link key={h} href={h} className={`flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2 text-sm ${on ? "bg-violet-600 text-white" : "text-stone-700 hover:bg-stone-100"}`}>
            {l}{h.endsWith("notifications") && unread > 0 && <span className="ml-2 rounded-full bg-red-500 px-1.5 text-xs text-white">{unread}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
