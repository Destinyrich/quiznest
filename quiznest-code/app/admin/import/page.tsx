import ImportForm from "@/components/admin/ImportForm";

export default function ImportPage() {
  const code = "rounded bg-stone-100 px-1 text-xs";
  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-3xl font-extrabold">Import quizzes</h1>
      <p className="text-stone-600">Add many quizzes at once from a CSV or JSON file. Imported quizzes are published straight away under your account. Everything is checked first, and if any problem is found nothing is imported.</p>

      <div className="rounded-2xl border bg-white p-4 text-sm">
        <h2 className="mb-1 font-bold">CSV format (one row per question)</h2>
        <p>Header row: <code className={code}>title,category,question,option1,option2,option3,option4,answer</code></p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-600">
          <li>Rows with the same title become one quiz (3 to 30 questions each).</li>
          <li><code className={code}>answer</code> is the number of the correct option (1 for option1) or the exact text of it.</li>
          <li>You can use up to <code className={code}>option6</code>. Put quotes around text that contains commas.</li>
        </ul>
        <h2 className="mb-1 mt-4 font-bold">JSON format</h2>
        <p>A list of quizzes: <code className={code}>{`[{ "title", "category", "questions": [{ "q", "options": [...], "answerIndex": 0 }] }]`}</code>. Here <code className={code}>answerIndex</code> starts at 0, so 0 is the first option. You may use <code className={code}>{`"answer": "text"`}</code> instead.</p>
        <p className="mt-3">Samples: <a className="text-violet-600 underline" href="/samples/quiznest-sample.csv" download>CSV</a> · <a className="text-violet-600 underline" href="/samples/quiznest-sample.json" download>JSON</a></p>
      </div>

      <ImportForm />
    </div>
  );
}
