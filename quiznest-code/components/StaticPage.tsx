export default function StaticPage({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <article className="max-w-2xl space-y-3 leading-relaxed [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_a]:text-violet-600 [&_a]:underline">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {updated && <p className="text-sm text-stone-500">Last updated: {updated}</p>}
      {children}
    </article>
  );
}
