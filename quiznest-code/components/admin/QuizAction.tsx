"use client";
import { useRouter } from "next/navigation";

export default function QuizAction({ id, status }: { id: string; status: string }) {
  const r = useRouter();
  const act = async (action: "approve" | "reject") => {
    await fetch(`/api/admin/quizzes/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action }) });
    r.refresh();
  };
  const b = "mr-2 rounded-lg border px-3 py-1 text-xs";
  return (
    <div className="mt-2">
      {status !== "PUBLISHED" && <button className={b} onClick={() => act("approve")}>Approve & publish</button>}
      {status !== "REJECTED" && <button className={b} onClick={() => act("reject")}>{status === "PUBLISHED" ? "Unpublish" : "Reject"}</button>}
    </div>
  );
}
