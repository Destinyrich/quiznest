"use client";
import { useState } from "react";

type Item = { title: string; category: string; questions: number; duplicate: boolean };

export default function ImportForm() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(commit: boolean) {
    setBusy(true); setErrors([]); setDone("");
    const r = await fetch("/api/admin/import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, commit }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) { setItems(null); return setErrors(j.errors ?? [j.error ?? "Import failed"]); }
    if (commit) { setItems(null); setText(""); setDone(`Imported ${j.created} quiz(zes)${j.skipped ? `, skipped ${j.skipped} that already exist` : ""}. They are live now.`); }
    else setItems(j.items);
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { setText(String(rd.result ?? "")); setItems(null); setErrors([]); setDone(""); };
    rd.readAsText(f);
  }

  const fresh = items?.filter((i) => !i.duplicate).length ?? 0;
  return (
    <div className="space-y-3">
      <input type="file" accept=".csv,.json,.txt" onChange={onFile} className="text-sm" />
      <textarea value={text} onChange={(e) => { setText(e.target.value); setItems(null); }} rows={10}
        placeholder="…or paste your CSV or JSON here" className="w-full rounded-xl border bg-white p-3 font-mono text-xs" />
      <button disabled={busy || !text.trim()} onClick={() => send(false)} className="rounded-xl bg-violet-600 px-5 py-2.5 font-semibold text-white disabled:opacity-50">Check file</button>

      {errors.length > 0 && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          <b>Nothing was imported. Please fix these and try again:</b>
          <ul className="mt-1 list-disc pl-5">{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
        </div>
      )}
      {done && <p className="rounded-xl border border-green-300 bg-green-50 p-3 text-sm text-green-700">{done}</p>}

      {items && (
        <div className="rounded-xl border bg-white p-3 text-sm">
          <b>{items.length} quiz(zes) found, {fresh} new.</b>
          <ul className="mt-2 divide-y">
            {items.map((i, k) => (
              <li key={k} className="flex justify-between py-1.5">
                <span>{i.title} <span className="text-stone-500">· {i.category} · {i.questions} questions</span></span>
                {i.duplicate && <span className="text-xs text-amber-600">already exists, will be skipped</span>}
              </li>
            ))}
          </ul>
          <button disabled={busy || !fresh} onClick={() => send(true)} className="mt-3 rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white disabled:opacity-50">
            Import {fresh} and publish
          </button>
        </div>
      )}
    </div>
  );
}
