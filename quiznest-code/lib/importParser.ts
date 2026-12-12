import { validateQuiz, type QuizInput, type QuizQ } from "./quizValidation";

export const MAX_IMPORT = 100;

/** Small CSV parser: quoted fields, escaped quotes, commas/newlines inside quotes, BOM, CRLF. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], f = "", inQ = false;
  const t = text.replace(/^\uFEFF/, "");
  const endRow = () => { row.push(f); f = ""; if (row.some((x) => x.trim() !== "")) rows.push(row); row = []; };
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inQ) {
      if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else inQ = false; }
      else f += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; endRow(); }
    else f += c;
  }
  endRow();
  return rows;
}

export type Parsed = { quizzes: QuizInput[]; errors: string[] };

export function parseImport(text: string): Parsed {
  const trimmed = text.trim();
  return trimmed.startsWith("[") || trimmed.startsWith("{") ? fromJson(trimmed) : fromCsv(trimmed);
}

function finish(list: { label: string; raw: any }[]): Parsed {
  const quizzes: QuizInput[] = [], errors: string[] = [];
  if (!list.length) errors.push("No quizzes found in the file.");
  if (list.length > MAX_IMPORT) errors.push(`Too many quizzes (${list.length}). Import at most ${MAX_IMPORT} at a time.`);
  if (errors.length) return { quizzes, errors };
  for (const { label, raw } of list) {
    const r = validateQuiz(raw);
    if (r.error) errors.push(`${label}: ${r.error}`); else quizzes.push(r.data);
  }
  return { quizzes, errors };
}

function fromJson(text: string): Parsed {
  let j: any;
  try { j = JSON.parse(text); } catch (e: any) { return { quizzes: [], errors: [`Could not read the JSON: ${e.message}`] }; }
  const arr = Array.isArray(j) ? j : Array.isArray(j?.quizzes) ? j.quizzes : [j];
  return finish(arr.map((raw: any, i: number) => ({ label: `Quiz ${i + 1}${raw?.title ? ` (${raw.title})` : ""}`, raw })));
}

function fromCsv(text: string): Parsed {
  const rows = parseCsv(text);
  if (rows.length < 2) return { quizzes: [], errors: ["The CSV needs a header row and at least one question row."] };
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const col = (n: string) => head.indexOf(n);
  const missing = ["title", "category", "question", "answer", "option1", "option2"].filter((n) => col(n) < 0);
  if (missing.length) return { quizzes: [], errors: [`Missing column(s) in the header row: ${missing.join(", ")}`] };
  const optCols = [1, 2, 3, 4, 5, 6].map((n) => col(`option${n}`)).filter((i) => i >= 0);

  const errors: string[] = [];
  const groups = new Map<string, { title: string; category: string; questions: QuizQ[] }>();
  rows.slice(1).forEach((r, k) => {
    const line = k + 2, cell = (i: number) => (i >= 0 ? (r[i] ?? "").trim() : "");
    const title = cell(col("title")), q = cell(col("question"));
    if (!title && !q) return;
    const options = optCols.map((i) => cell(i)).filter(Boolean);
    const ans = cell(col("answer"));
    let answerIndex = /^\d+$/.test(ans) ? Number(ans) - 1 : options.findIndex((o) => o.toLowerCase() === ans.toLowerCase());
    if (answerIndex < 0 || answerIndex >= options.length) {
      errors.push(`Row ${line}: "answer" must be a number from 1 to ${options.length} or match one of the options`);
      answerIndex = -1;
    }
    const key = title.toLowerCase();
    if (!groups.has(key)) groups.set(key, { title, category: cell(col("category")), questions: [] });
    groups.get(key)!.questions.push({ q, options, answerIndex });
  });
  if (errors.length) return { quizzes: [], errors };
  return finish([...groups.values()].map((g) => ({ label: `Quiz “${g.title}”`, raw: g })));
}
