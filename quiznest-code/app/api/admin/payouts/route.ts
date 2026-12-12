import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { runPayout } from "@/lib/payouts";

// POST { period:"2026-10", adsenseRevenueCents, referralPercent?, commit? }
// commit=false -> preview table for the admin page; commit=true -> credits every user's ledger
export async function POST(req: Request) {
  await requireAdmin();
  const b = await req.json();
  try { return NextResponse.json(await runPayout(b)); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 400 }); }
}
