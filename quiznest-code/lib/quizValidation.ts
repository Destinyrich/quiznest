import { randomBytes } from "crypto";

export type QuizQ = { q: string; options: string[]; answerIndex: number };
export type QuizInput = { title: string; category: string; questions: QuizQ[] };
export type Checked = { data: QuizInput; error?: undefined } | { error: string; data?: undefined };

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "quiz";
export const makeSlug = (title: string) => `${slugify(title)}-${randomBytes(3).toString("hex")}`;

/** Validates and cleans one quiz. Accepts answerIndex (0-based) or, as a fallback, `answer` (text of the correct option). */
export function validateQuiz(b: any): Checked {
  const title = String(b?.title ?? "").trim();
  const category = String(b?.category ?? "").trim();
  const raw = Array.isArray(b?.questions) ? b.questions : [];

  if (title.length < 3 || title.length > 100) return { error: "Title must be 3 to 100 characters" };
  if (category.length < 2 || category.length > 30) return { error: "Category must be 2 to 30 characters" };
  if (raw.length < 3 || raw.length > 30) return { error: "A quiz needs 3 to 30 questions" };

  const questions: QuizQ[] = [];
  for (let i = 0; i < raw.length; i++) {
    const q = String(raw[i]?.q ?? "").trim();
    const options: string[] = (Array.isArray(raw[i]?.options) ? raw[i].options : []).map((o: unknown) => String(o ?? "").trim());
    let answerIndex = raw[i]?.answerIndex;
    if (answerIndex === undefined && typeof raw[i]?.answer === "string")
      answerIndex = options.findIndex((o) => o.toLowerCase() === raw[i].answer.trim().toLowerCase());
    const n = `Question ${i + 1}`;
    if (!q || q.length > 300) return { error: `${n}: write the question (max 300 characters)` };
    if (options.length < 2 || options.length > 6 || options.some((o) => !o || o.length > 150))
      return { error: `${n}: needs 2 to 6 answer options, none empty (max 150 characters each)` };
    if (new Set(options.map((o) => o.toLowerCase())).size !== options.length)
      return { error: `${n}: two answer options are the same` };
    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= options.length)
      return { error: `${n}: pick the correct answer` };
    questions.push({ q, options, answerIndex });
  }
  return { data: { title, category, questions } };
}
