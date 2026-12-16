import Link from "next/link";
import ConsultationActions from "@/components/ConsultationActions";

export type GuideQuestion = { q: string; a: string; href?: string; label?: string };

export default function GuideQuestions({ questions }: { questions: GuideQuestion[] }) {
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-4xl px-5 py-10 md:py-14">
        <h2 className="font-serif text-2xl font-semibold text-ink">자주 묻는 질문</h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {questions.map(({ q, a, href, label }) => (
            <details key={q} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink">
                {q}<span aria-hidden="true" className="text-xl text-primary group-open:rotate-45">+</span>
              </summary>
              <p className="pb-3 leading-7 text-muted">{a}</p>
              {href && <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">{label} →</Link>}
            </details>
          ))}
        </div>
        <ConsultationActions directions className="mt-8" />
      </div>
    </section>
  );
}
