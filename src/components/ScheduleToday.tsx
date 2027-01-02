"use client";

import { useEffect, useState } from "react";
import { CLINIC_CLOSED_HOLIDAYS, isPublicHoliday } from "@/lib/clinic";
import { koreaToday, visitDay } from "@/lib/visit-day";

export default function ScheduleToday() {
  const [date, setDate] = useState("");
  useEffect(() => {
    const update = () => setDate(koreaToday());
    update();
    const timer = setInterval(update, 60000);
    window.addEventListener("pageshow", update);
    return () => { clearInterval(timer); window.removeEventListener("pageshow",update); };
  }, []);
  const day = date && visitDay(date);
  if (!day) return null;
  const special = isPublicHoliday(date) || CLINIC_CLOSED_HOLIDAYS.some(h => h.makeupWednesdays.some(d=>d===date));
  const regular = !special && (day.kind==="weekday" || day.kind==="short");
  return <p className="schedule-day mt-3 text-sm leading-6 text-primary" data-weekday={regular ? new Date(date+"T00:00:00Z").getUTCDay() : undefined}>
    오늘 {day.title} · {day.hours}
    {regular ? " · 정규 진료표 기준" : day.cutoff ? " · 원장님별 일정은 전화로 문의해 주세요." : ""}
  </p>;
}
