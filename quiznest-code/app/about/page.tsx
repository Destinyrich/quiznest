import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/StaticPage";

export const metadata: Metadata = { title: "About", description: "What QuizNest is and how creators earn from it." };

export default function About() {
  return (
    <StaticPage title="About QuizNest">
      <p>QuizNest is a free quiz and trivia website. You can play quizzes on geography, science, sports, technology and more, and see your score and a full answer review at the end of every quiz.</p>
      <h2>For players</h2>
      <p>Every quiz is free to play and needs no account. Each question is answered one at a time, and the correct answer is shown straight after you pick.</p>
      <h2>For creators</h2>
      <p>Anyone can <Link href="/signup">create an account</Link> and <Link href="/create">publish their own quizzes</Link>. Every quiz is reviewed by our team before it goes live, to keep the quality high.</p>
      <p>The site is supported by advertising. A share of the real advertising revenue is set aside each month and divided between creators according to the number of valid plays their quizzes received. Creators can also earn a bonus when someone they invite joins and publishes quizzes. See our <Link href="/terms">Terms</Link> for the details.</p>
      <h2>Get in touch</h2>
      <p>Questions, feedback or a quiz you want removed? Visit our <Link href="/contact">Contact page</Link>.</p>
    </StaticPage>
  );
}
