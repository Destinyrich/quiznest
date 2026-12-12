"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Q = { q: string; options: string[]; answerIndex: number };
const blank = (): Q => ({ q: "", options: ["", "", "", ""], answerIndex: 0 });
const cls = "my-1 w-full rounded-lg border bg-white p-3";
const CATS = ["Geography", "Science", "Sports", "Technology", "History", "Entertainment", "General Knowledge"];

type Initial = { id: string; title: string; category: string; questions: Q[] };

export default function CreateQuizForm({ initial, note }: { initial?: Initial; note?: string }) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [qs, setQs] = useState<Q[]>(initial?.questions ?? [blank(), blank(), blank()]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const upd = (i: number, patch: Partial<Q>) => setQs(qs.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const updOpt = (i: number, j: number, v: string) => upd(i, { options: qs[i].options.map((o, k) => (k === j ? v : o)) });

  async function submit() {
    setErr(""); setBusy(true);
    const r = await fetch(initial ? `/api/quizzes/${initial.id}` : "/api/quizzes", { method: initial ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, category, questions: qs }) });
    setBusy(false);
    if (!r.ok) return setErr((await r.json().catch(() => ({}))).error ?? "Could not submit quiz");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold">{initial ? "Edit quiz" : "Create a quiz"}</h1>
        <p className="text-sm text-stone-500">{initial ? note : "Add at least 3 questions. Your quiz is reviewed by our team before it goes live."}</p>
      </div>

      <div className="rounded-2xl border bg-white p-4">
        <label className="text-sm font-semibold">Quiz title
          <input className={cls} value={title} maxLength={100} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. African Capitals" /></label>
        <label className="text-sm font-semibold">Category
          <input className={cls} list="cats" value={category} maxLength={30} onChange={(e) => setCategory(e.target.value)} placeholder="Pick or type a category" /></label>
        <datalist id="cats">{CATS.map((c) => <option key={c} value={c} />)}</datalist>
      </div>

      {qs.map((x, i) => (
        <div key={i} className="rounded-2xl border bg-white p-4">
          <div className="flex items-center justify-between">
            <b>Question {i + 1}</b>
            {qs.length > 3 && <button className="text-sm text-red-600" onClick={() => setQs(qs.filter((_, k) => k !== i))}>Remove</button>}
          </div>
          <input className={cls} value={x.q} maxLength={300} onChange={(e) => upd(i, { q: e.target.value })} placeholder="Type the question" />
          <p className="mt-2 text-xs text-stone-500">Answer options. Tick the correct one.</p>
          {x.options.map((o, j) => (
            <div key={j} className="flex items-center gap-2">
              <input type="radio" name={`correct-${i}`} checked={x.answerIndex === j} onChange={() => upd(i, { answerIndex: j })} aria-label={`Option ${j + 1} is correct`} />
              <input className={cls} value={o} maxLength={150} onChange={(e) => updOpt(i, j, e.target.value)} placeholder={`Option ${j + 1}`} />
            </div>
          ))}
        </div>
      ))}

      {qs.length < 30 && <button className="rounded-xl border bg-white px-4 py-2" onClick={() => setQs([...qs, blank()])}>+ Add question</button>}
      {err && <p className="text-sm text-red-600">{err}</p>}
      <div><button disabled={busy} onClick={submit} className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Saving…" : initial ? "Save changes" : "Submit for review"}</button></div>
    </div>
  );
}
