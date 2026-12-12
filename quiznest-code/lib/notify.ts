import { prisma } from "./prisma";

/** Saves an in-app notification and, if RESEND_API_KEY + ADMIN_EMAIL are set, emails the admin. Never throws. */
export async function notifyAdmin(type: string, title: string, body: string) {
  try { await prisma.notification.create({ data: { type, title, body } }); } catch (e) { console.error("notify db", e); }
  const key = process.env.RESEND_API_KEY, to = process.env.ADMIN_EMAIL;
  if (!key || !to) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.MAIL_FROM ?? "QuizNest <onboarding@resend.dev>", to, subject: title, text: body }),
    });
  } catch (e) { console.error("notify email", e); }
}
