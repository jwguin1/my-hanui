"use client";

import Link from "next/link";
import { useState } from "react";

import { findQuestions, type QuestionEntry } from "@/lib/question-search";
export type { QuestionEntry } from "@/lib/question-search";

const PAGE = 12;
const GROUPS = ["전체", "통증", "다이어트", "미용", "기능성 소화불량", "두통·어지럼", "갱년기", "체질보약"];

export default function QuestionDirectory({ entries, groups = GROUPS }: { entries: QuestionEntry[]; groups?: readonly string[] }) {
  const availableGroups = [...new Set([...groups, ...entries.map(e => e.group)])];
  const [group, setGroup] = useState("전체");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const visible = findQuestions(entries, query, group);
  const examples = groups === GROUPS ? ["점 하나", "감비환 가격", "대인 접수번호", "침만", "추나 비용"] : ["두통", "어깨", "소화불량"];
  function search(value: string) {
    setLimit(PAGE);
    setQuery(value);
  }
  return <section id="question-directory" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-8">
    <label htmlFor="question-search" className="block text-lg font-semibold text-ink">질문 검색</label>
    <input id="question-search" type="search" value={query} onChange={e => search(e.target.value)} placeholder={examples.slice(0,3).join(", ")} className="mt-3 w-full rounded-xl border border-line bg-card px-4 py-4 text-base text-ink focus:outline-2 focus:outline-primary" />
    <div className="my-2 flex flex-wrap gap-x-4">
      {examples.map(term => <button type="button" key={term} className="min-h-11 text-sm font-medium text-primary hover:underline" onClick={() => { setGroup("전체"); search(term); }}>#{term}</button>)}
    </div>
    <details className="border-y border-line pb-2">
      <summary className="cursor-pointer py-3 text-sm font-semibold text-primary">진료별로 찾기 · {group}</summary>
    <div role="group" aria-label="진료별 질문 분류" className="mt-5 flex flex-wrap gap-2">
      {availableGroups.map(g => <button key={g} type="button" aria-pressed={group === g} onClick={() => { setLimit(PAGE); setGroup(g); }} className={`rounded-full border px-4 py-2.5 text-sm font-medium ${group === g ? "border-primary bg-primary text-white" : "border-line bg-card text-ink"}`}>{g === "잡티제거" ? "잡티제거·색소·리프팅" : g === "일산감비환" ? "일산감비환 · 다이어트" : g === "치료선택" ? "피부 고민·치료 선택" : g === "방문준비" ? "의료기관 선택·방문" : g}</button>)}
    </div>
    </details>
    <div className="my-4 flex items-center justify-between">
      <p role="status" className="text-sm text-muted">{visible.length}개 중 {Math.min(limit,visible.length)}개 표시</p>
      {(query || group!=="전체") && <button type="button" onClick={() => {search("");setGroup("전체");}} className="min-h-11 text-sm text-primary underline">검색 초기화</button>}
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {visible.slice(0,limit).map(e => {
        // A document navigation expands native disclosures around a fragment, including with JavaScript disabled.
        const EntryLink = e.href.includes("#") || e.href.startsWith("https://") ? "a" : Link;
        return <article key={e.href} className="rounded-2xl border border-line bg-card p-5">
        <p className="text-sm font-medium text-primary">{e.group}</p>
        <h2 className="mt-2 text-lg font-semibold leading-relaxed text-ink"><EntryLink href={e.href} className="hover:text-primary">{e.title}</EntryLink></h2>
        <p className="mt-3 text-base leading-relaxed text-muted">{e.description}</p>
        <EntryLink href={e.href} aria-label={`${e.title} 답변 읽기`} className="mt-2 inline-flex min-h-11 items-center text-base font-medium text-primary underline underline-offset-4">답변 읽기 →</EntryLink>
      </article>;
      })}
    </div>
    {limit < visible.length && <button type="button" onClick={() => setLimit(n=>n+PAGE)} className="mx-auto mt-7 block min-h-12 rounded-lg border border-primary px-8 font-semibold text-primary">질문 {Math.min(PAGE,visible.length-limit)}개 더 보기 ↓</button>}
    <noscript><ul>{entries.slice(PAGE).map(e=><li key={e.href}><a href={e.href}>{e.title}</a></li>)}</ul></noscript>
    {visible.length === 0 && <div className="rounded-xl border border-line p-6"><p>일치하는 질문이 없습니다. 다른 단어로 검색하거나 전체 분류를 살펴보세요.</p><button type="button" onClick={() => { search(""); setGroup("전체"); }} className="mt-4 text-primary underline">전체 질문 보기</button></div>}
  </section>;
}
