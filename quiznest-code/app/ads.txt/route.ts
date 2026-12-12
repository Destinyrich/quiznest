export const dynamic = "force-dynamic";

// Served at /ads.txt, built from NEXT_PUBLIC_ADSENSE_ID (e.g. ca-pub-123 -> pub-123)
export function GET() {
  const id = (process.env.NEXT_PUBLIC_ADSENSE_ID ?? "").replace(/^ca-/, "");
  const body = id ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : "";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
