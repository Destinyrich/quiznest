import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export const metadata: Metadata = { title: "Terms of Use", description: "The rules for using QuizNest and for creator earnings." };

export default function Terms() {
  return (
    <StaticPage title="Terms of Use" updated="December 2026">
      <p>By using QuizNest you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2>Using the site</h2>
      <p>You may play quizzes for free. Do not misuse the site, attempt to break or overload it, or use bots or scripts to play quizzes or inflate play counts.</p>

      <h2>Accounts</h2>
      <p>You are responsible for your account and keeping your password safe. You must give accurate information and may only have one account.</p>

      <h2>Your quizzes</h2>
      <ul>
        <li>You must own or have the right to share everything you submit. Do not copy quizzes, text or images from others.</li>
        <li>No hateful, sexual, violent, illegal, misleading or harassing content.</li>
        <li>Answers should be accurate. Quizzes may be edited, rejected or removed at our discretion.</li>
        <li>By submitting a quiz you give QuizNest a non-exclusive licence to display and promote it on the site.</li>
      </ul>

      <h2>Creator earnings</h2>
      <ul>
        <li>QuizNest earns money from advertising. Each month, 30% of the real advertising revenue received for that month is placed in a creator pool and divided between creators in proportion to their valid plays.</li>
        <li>Earnings depend entirely on actual ad revenue, which varies. We do not guarantee any level of income, and a month with little or no revenue may mean little or no earnings.</li>
        <li>Referral bonuses may be paid when someone you invite earns money. They are paid by QuizNest and are not taken from the person you invited.</li>
        <li>Only valid plays count. Repeat plays from the same visitor on the same day, bot traffic and suspicious activity are not counted.</li>
        <li>Earnings are credited after each monthly calculation, not in real time.</li>
      </ul>

      <h2>Withdrawals</h2>
      <p>The minimum withdrawal is $10.00. Requests are reviewed before payment and funds are held while a request is pending. If a request is rejected, the held amount is returned to your balance. Payment times and fees depend on the method you choose.</p>

      <h2>Fraud and fair use</h2>
      <p>Do not click your own ads, ask others to click ads, or use any method to artificially increase plays or ad clicks. We may withhold earnings, remove content or close accounts involved in fraud or breaking these terms.</p>

      <h2>Advertising</h2>
      <p>The site shows third-party ads. We are not responsible for the content of advertisers or other websites linked from QuizNest.</p>

      <h2>Disclaimer and liability</h2>
      <p>QuizNest is provided “as is”. We try to keep quizzes accurate but cannot guarantee it. To the extent allowed by law, we are not liable for losses arising from your use of the site.</p>

      <h2>Changes</h2>
      <p>We may update these terms. Continued use of the site after a change means you accept the new terms.</p>
    </StaticPage>
  );
}
