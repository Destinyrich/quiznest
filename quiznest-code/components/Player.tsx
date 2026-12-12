"use client";
import { useState } from "react";
import Link from "next/link";
import AdSlot from "./AdSlot";

type Q = { q: string; options: string[]; answerIndex: number };

export default function Player({ slug, title, questions }: { slug: string; title: string; questions: Q[] }) {
  const [i, setI] = useState(0);
  const [pk, setPk] = useState<number | null>(null);
  const [ans, setAns] = useState<number[]>([]);
  const n = questions.length;

  if (i >= n) {
    const score = ans.filter((a, k) => a === questions[k].answerIndex).length;
    return (
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-extrabold">You scored {score}/{n}</h1>
        <div className="my-4 flex gap-3">
          <button onClick={() => { setI(0); setPk(null); setAns([]); }} className="rounded-xl bg-violet-600 px-5 py-2.5 font-semibold text-white">Play again</button>
          <button onClick={() => navigator.clipboard?.writeText(`${location.origin}/quiz/${slug}`)} className="rounded-xl border bg-white px-5 py-2.5">Copy share link</button>
        </div>
        <h2 className="mt-6 text-lg font-bold">Answer review</h2>
        {questions.map((q, k) => (
          <div key={k} className="my-2 rounded-xl border bg-white p-3">
            <b>{q.q}</b>
            <p className="text-sm text-stone-500">Correct: {q.options[q.answerIndex]} · You: {q.options[ans[k]]} {ans[k] === q.answerIndex ? "✓" : "✗"}</p>
          </div>
        ))}
        <AdSlot />
        <Link href="/" className="text-violet-600">More quizzes →</Link>
      </div>
    );
  }

  const cur = questions[i];
  return (
    <div className="mx-auto max-w-xl rounded-2xl border bg-white p-5">
      <small className="text-stone-500">{title} · Question {i + 1} of {n}</small>
      <div className="my-3 h-2 overflow-hidden rounded-full bg-violet-100">
        <i className="block h-full bg-violet-600" style={{ width: `${((i + (pk !== null ? 1 : 0)) / n) * 100}%` }} />
      </div>
      <h2 className="mb-3 text-xl font-bold">{cur.q}</h2>
      {cur.options.map((o, j) => {
        const state = pk === null ? "" : j === cur.answerIndex ? "border-green-600 bg-green-50" : j === pk ? "border-red-500 bg-red-50" : "";
        return <button key={j} disabled={pk !== null} onClick={() => { setPk(j); setAns([...ans, j]); }}
          className={`my-2 block w-full rounded-xl border p-3.5 text-left ${state}`}>{o}</button>;
      })}
      {pk !== null && <button onClick={() => { setI(i + 1); setPk(null); }}
        className="mt-3 rounded-xl bg-violet-600 px-5 py-2.5 font-semibold text-white">{i + 1 < n ? "Next question" : "See results"}</button>}
    </div>
  );
}
