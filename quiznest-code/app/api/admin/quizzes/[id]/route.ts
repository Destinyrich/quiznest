import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// PATCH { action: "approve" | "reject" }
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try { await requireAdmin(); } catch (e) { if (e instanceof Response) return e; throw e; }
  const { action } = await req.json();
  if (action !== "approve" && action !== "reject") return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  const exists = await prisma.quiz.findUnique({ where: { id: params.id }, select: { id: true } });
  if (!exists) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const q = await prisma.quiz.update({ where: { id: params.id }, data: { status: action === "approve" ? "PUBLISHED" : "REJECTED" } });
  return NextResponse.json(q);
}
