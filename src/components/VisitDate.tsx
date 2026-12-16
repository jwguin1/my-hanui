"use client";

import { useEffect, useState } from "react";
import { koreaToday, suggestedVisitDate, visitDay } from "@/lib/visit-day";

export default function VisitDate({ initial, mode = "today" }: { initial: string; mode?: "sunday" | "night" | "today" }) {
  const [today, setToday] = useState(initial);
  const [selection, setSelection] = useState<string | null>(null);
  useEffect(() => {
    function refresh() {
      const date = koreaToday();
      setToday(date);
      setSelection(value => value && value < date ? null : value);
    }
    refresh();
    const timer = setInterval(refresh, 60000);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  const date = selection ?? suggestedVisitDate(today, mode);
  const day = visitDay(date);
  return (
    <section id="visit-date" aria-label="날짜별 진료시간" className="scroll-mt-24 rounded-2xl border border-line bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="visit-day" className="font-semibold text-ink">방문 날짜</label>
        <button type="button" onClick={() => setSelection(today)} className="min-h-11 px-2 text-sm font-semibold text-primary underline underline-offset-4">오늘 보기</button>
      </div>
      <input type="date" id="visit-day" value={date} min={today} onChange={e => setSelection(e.target.value)}
        className="block min-h-12 w-full min-w-0 max-w-full rounded-lg border border-line bg-surface px-3 text-base text-ink" />
      <div aria-live="polite" aria-atomic="true" className="mt-5 min-h-28">
        {day && date >= today ? <>
          <p className="font-semibold text-ink">{day.title}{today === date ? " · 오늘" : ""}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-primary">{day.hours}</p>
          {day.cutoff && <p className="mt-1 font-semibold text-ink">접수 마감 {day.cutoff}</p>}
          <p className="mt-1 text-sm text-muted">{day.detail}</p>
        </> : <p>오늘 이후의 날짜를 선택해 주세요.</p>}
      </div>
    </section>
  );
}
