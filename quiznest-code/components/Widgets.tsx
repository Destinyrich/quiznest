"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const post = (url: string, body: unknown, method = "POST") =>
  fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
const usd = (c: number) => "$" + (c / 100).toFixed(2);
const inp = "my-1 w-full rounded-lg border p-3";
const btn = "rounded-xl bg-violet-600 px-4 py-2 font-semibold text-white";

export function CopyButton({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return <button className={btn} onClick={() => { navigator.clipboard?.writeText(text); setOk(true); }}>{ok ? "Copied ✓" : "Copy link"}</button>;
}

export function WithdrawForm({ balanceCents }: { balanceCents: number }) {
  const r = useRouter();
  const [amount, setAmount] = useState(""), [method, setMethod] = useState("Bank transfer"), [details, setDetails] = useState(""), [msg, setMsg] = useState("");
  async function go() {
    const res = await post("/api/withdrawals", { amountCents: Math.round(+amount * 100), method, accountDetails: details });
    setMsg(res.ok ? "Request sent. Funds are held until review." : (await res.json()).error ?? "Failed");
    if (res.ok) { setAmount(""); r.refresh(); }
  }
  return (
    <div className="max-w-sm rounded-2xl border bg-white p-4">
      <small className="text-stone-500">Available {usd(balanceCents)} · minimum $10.00</small>
      <input className={inp} type="number" placeholder="Amount (USD)" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <select className={inp} value={method} onChange={(e) => setMethod(e.target.value)}><option>Bank transfer</option><option>Mobile money</option><option>PayPal</option></select>
      <input className={inp} placeholder="Account details" value={details} onChange={(e) => setDetails(e.target.value)} />
      <button className={btn + " w-full"} onClick={go}>Request withdrawal</button>
      {msg && <p className="mt-2 text-sm">{msg}</p>}
    </div>
  );
}

export function WAction({ id, status }: { id: string; status: string }) {
  const r = useRouter();
  const act = async (action: string) => { await post(`/api/admin/withdrawals/${id}`, { action }, "PATCH"); r.refresh(); };
  const b = "mr-2 rounded-lg border px-3 py-1 text-xs";
  return status === "PENDING" ? <><button className={b} onClick={() => act("approve")}>Approve</button><button className={b} onClick={() => act("reject")}>Reject</button></>
    : status === "APPROVED" ? <><button className={b} onClick={() => act("paid")}>Mark paid</button><button className={b} onClick={() => act("reject")}>Reject</button></> : null;
}

export function PayoutRunner() {
  const [period, setPeriod] = useState(new Date().toISOString().slice(0, 7)), [rev, setRev] = useState("0"), [pct, setPct] = useState("10");
  const [res, setRes] = useState<any>(null), [err, setErr] = useState(""), [done, setDone] = useState(false);
  async function run(commit: boolean) {
    setErr("");
    const r = await post("/api/admin/payouts", { period, adsenseRevenueCents: Math.round(+rev * 100), referralPercent: +pct, commit });
    const j = await r.json();
    if (!r.ok) return setErr(j.error ?? "Failed");
    setRes(j); setDone(commit);
  }
  return (
    <div>
      <div className="grid max-w-xl gap-3 sm:grid-cols-3">
        <label className="text-sm">Month<input className={inp} value={period} onChange={(e) => setPeriod(e.target.value)} /></label>
        <label className="text-sm">Real ad revenue ($)<input className={inp} type="number" value={rev} onChange={(e) => setRev(e.target.value)} /></label>
        <label className="text-sm">Referral %<input className={inp} type="number" value={pct} onChange={(e) => setPct(e.target.value)} /></label>
      </div>
      <button className={btn} onClick={() => run(false)}>Preview payout</button>
      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      {res && (
        <div className="mt-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {[["Creator pool (30%)", res.poolCents], ["Referral bonuses", res.bonusTotal], ["Your net", res.ownerNetCents]].map(([l, v]) => (
              <div key={l as string} className="rounded-xl border bg-white p-3"><small className="text-stone-500">{l}</small><b className="block text-2xl">{usd(v as number)}</b></div>
            ))}
          </div>
          <div className="mt-4 overflow-x-auto rounded-xl border bg-white">
            <table className="w-full min-w-[480px] text-sm">
              <thead><tr className="text-left text-stone-500"><th className="p-3">Creator</th><th>Views</th><th>Earnings</th><th>Bonus to referrer</th></tr></thead>
              <tbody>{res.lines.map((l: any) => <tr key={l.userId} className="border-t"><td className="p-3">{l.email}</td><td>{l.views.toLocaleString()}</td><td>{usd(l.earnCents)}</td><td>{l.bonusCents ? usd(l.bonusCents) : "—"}</td></tr>)}</tbody>
            </table>
          </div>
          <button disabled={done} className={btn + " mt-4 disabled:opacity-50"} onClick={() => confirm("Credit every user's balance for this month? This cannot be repeated.") && run(true)}>
            {done ? "Committed ✓" : "Commit payout"}</button>
        </div>
      )}
    </div>
  );
}
