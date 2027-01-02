import Link from "next/link";
import type { ReactNode } from "react";

export type LocalFaq = { q: string; a: string };

export default function LocalBlock({
  title,
  paragraphs: [intro, access],
  faqs,
}: {
  title: string;
  paragraphs: [ReactNode, string];
  faqs: LocalFaq[];
}) {
  return (
    <section className="bg-[var(--bg)]">
      <div className="section-padding !pb-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-surface p-7">
          <h2 className="text-[18px] font-semibold text-ink">{title}</h2>

          <div className="mt-4 space-y-3 text-base leading-7 text-muted">
            <p>{intro}</p>
            <p>{access}</p>
          </div>

          <nav className="mt-4 flex flex-wrap gap-x-5 text-sm font-semibold text-primary">
          <Link href="/contact#visit-date" className="py-3">오늘 접수 마감 →</Link>
          <Link href="/contact#parking" className="py-3">주차와 길찾기 →</Link>
          <Link href="/contact#from-unjeong" className="py-3">파주 운정에서 오는 길 →</Link>
        </nav>
        <details className="mt-2 border-t border-line pt-3">
          <summary className="cursor-pointer py-2 font-semibold">진료와 방문에 관한 질문</summary>
          <dl className="mt-3 space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-[14px] font-medium text-ink">{f.q}</dt>
                <dd className="mt-1.5 text-[14px] leading-[1.9] text-muted">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </details>
        </div>
      </div>
    </section>
  );
}
