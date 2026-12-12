import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How QuizNest collects and uses your data." };

export default function Privacy() {
  const email = process.env.CONTACT_EMAIL ?? process.env.ADMIN_EMAIL;
  return (
    <StaticPage title="Privacy Policy" updated="December 2026">
      <p>This policy explains what information QuizNest collects, why, and the choices you have.</p>

      <h2>Information we collect</h2>
      <ul>
        <li><b>Account information:</b> your name, email address and a securely hashed password, if you create an account.</li>
        <li><b>Creator information:</b> quizzes you submit, your referral code, your earnings balance, and any withdrawal details (method and account details) you provide.</li>
        <li><b>Play counts:</b> to count valid plays and prevent fraud, we create an anonymous one-way hash from your IP address, browser type and the date. We do not store your raw IP address in our play records.</li>
        <li><b>Technical data:</b> standard server logs such as pages requested, browser type and approximate time of visit.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To run the site, sign you in and show your dashboard.</li>
        <li>To count valid plays, detect abuse and calculate creator earnings.</li>
        <li>To review withdrawal requests and pay creators.</li>
        <li>To contact you about your account or a quiz you submitted.</li>
      </ul>

      <h2>Advertising and cookies</h2>
      <p>We use Google AdSense to show ads. Google and its partners may use cookies and similar technologies to serve ads based on your visits to this and other websites. Google’s use of advertising cookies enables it and its partners to show ads to you based on your visit to our site and/or other sites on the internet.</p>
      <p>You can opt out of personalised advertising by visiting Google’s Ads Settings, or learn more about how Google uses information from sites that use its services on Google’s privacy and terms pages. Where required by law, we will ask for your consent before personalised ads are shown.</p>
      <p>We also use essential cookies to keep you signed in.</p>

      <h2>Sharing your information</h2>
      <p>We do not sell your personal information. We share data only with service providers that help us run the site (for example hosting, database and email providers, and Google for advertising) and when required by law.</p>

      <h2>How long we keep it</h2>
      <p>We keep account and earnings records for as long as your account is active and as long as needed for accounting and legal purposes. You can ask us to delete your account at any time.</p>

      <h2>Your rights</h2>
      <p>You can ask to access, correct or delete your personal data, or object to how it is used. We handle personal data in line with applicable data protection law, including the Nigeria Data Protection Act where it applies.</p>

      <h2>Children</h2>
      <p>QuizNest is not intended for children under 13, and we do not knowingly collect their personal information.</p>

      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

      <h2>Contact</h2>
      <p>{email ? <>Questions about privacy? Email <a href={`mailto:${email}`}>{email}</a>.</> : <>Questions about privacy? Use our contact page.</>}</p>
    </StaticPage>
  );
}
