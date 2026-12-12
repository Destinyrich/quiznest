"use client";
import { useRouter } from "next/navigation";
export default function MarkRead() {
  const r = useRouter();
  return <button className="rounded-lg border bg-white px-3 py-1.5 text-sm" onClick={async () => { await fetch("/api/admin/notifications", { method: "PATCH" }); r.refresh(); }}>Mark all as read</button>;
}
