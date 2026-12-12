import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export const metadata: Metadata = { title: "Contact", description: "How to contact the QuizNest team." };

export default function Contact() {
  const email = process.env.CONTACT_EMAIL ?? process.env.ADMIN_EMAIL;
  return (
    <StaticPage title="Contact us">
      <p>We read every message. Email us for support, feedback, copyright or content complaints, or questions about your earnings and withdrawals.</p>
      {email ? (
        <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
      ) : (
        <p>Email address coming soon.</p>
      )}
      <p>We aim to reply within a few working days. If you are reporting a quiz, please include its link and tell us what the problem is.</p>
    </StaticPage>
  );
}
