"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

function Form() {
  const [f, setF] = useState({ name: "", email: "", password: "", ref: useSearchParams().get("ref") ?? "" });
  const [err, setErr] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  async function go() {
    const r = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    if (!r.ok) return setErr((await r.json()).error ?? "Could not sign up");
    await signIn("credentials", { email: f.email, password: f.password, callbackUrl: "/dashboard" });
  }
  const cls = "my-1 w-full rounded-lg border p-3";
  return (
    <div className="mx-auto max-w-sm rounded-2xl border bg-white p-6">
      <h1 className="mb-1 text-2xl font-extrabold">Create your account</h1>
      <p className="mb-3 text-sm text-stone-500">Publish quizzes and earn a share of ad revenue.</p>
      <input className={cls} placeholder="Full name" value={f.name} onChange={set("name")} />
      <input className={cls} type="email" placeholder="Email" value={f.email} onChange={set("email")} />
      <input className={cls} type="password" placeholder="Password (8+ characters)" value={f.password} onChange={set("password")} />
      <input className={cls} placeholder="Referral code (optional)" value={f.ref} onChange={set("ref")} />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button onClick={go} className="mt-3 w-full rounded-xl bg-violet-600 p-3 font-semibold text-white">Sign up</button>
    </div>
  );
}
export default function Signup() { return <Suspense><Form /></Suspense>; }
