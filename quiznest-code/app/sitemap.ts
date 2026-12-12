import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const quizzes = await prisma.quiz.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, createdAt: true } });
  return [
    { url: base },
    ...["about", "contact", "privacy", "terms"].map((p) => ({ url: `${base}/${p}` })),
    ...quizzes.map((q) => ({ url: `${base}/quiz/${q.slug}`, lastModified: q.createdAt })),
  ];
}
