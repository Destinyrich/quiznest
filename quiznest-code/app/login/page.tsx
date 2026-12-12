"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState(""), [password, setPassword] = useState(""), [err, setErr] = useState("");
  async function go() {
    const r = await signIn("credentials", { email, password, redirect: false });
    if (r?.error) setErr("Wrong email or password"); else location.href = "/dashboard";
  }
  return (
    <div className="mx-auto max-w-sm rounded-2xl border bg-white p-6">
      <h1 className="mb-3 text-2xl font-extrabold">Log in</h1>
      <input className="my-1 w-full rounded-lg border p-3" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="my-1 w-full rounded-lg border p-3" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button onClick={go} className="mt-3 w-full rounded-xl bg-violet-600 p-3 font-semibold text-white">Log in</button>
      <p className="mt-3 text-sm">No account? <Link href="/signup" className="text-violet-600">Sign up</Link></p>
    </div>
  );
}
