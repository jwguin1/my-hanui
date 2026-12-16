import {
  CLINIC, CLINIC_HOURS_HOLIDAY, CLINIC_HOURS_WEEKDAY, CLINIC_HOURS_WEEKEND,
  CLINIC_HOURS_LUNCH, CLINIC_HOLIDAY_TABLE_END, holidayFor, isClinicClosedDay,
  isClinicSchedulePending,
} from "./clinic.ts";

export function koreaToday(now = new Date()) {
  return new Date(now.getTime() + 9 * 3600000).toISOString().slice(0, 10);
}

// 일요일 안내에는 가까운 일요일을 표시하며 휴진인 경우에도 건너뛰지 않는다.
export function suggestedVisitDate(today: string, mode: "sunday" | "night" | "today") {
  if (mode === "today") return today;
  const from = Date.parse(today + "T00:00:00Z");
  for (let i = 0; i < 7; i++) {
    const day = new Date(from + i * 86400000);
    const date = day.toISOString().slice(0, 10);
    if (mode === "sunday" ? day.getUTCDay() === 0 : visitDay(date)?.kind === "weekday") return date;
  }
  return today;
}

export function visitDay(date: string) {
  const day = new Date(date + "T00:00:00Z");
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) return null;
  const holiday = holidayFor(date);
  const weekday = day.getUTCDay();
  const label = (day.getUTCMonth() + 1) + "월 " + day.getUTCDate() + "일 (" + "일월화수목금토"[weekday] + ")";
  const title = holiday ? label + " · " + holiday.name : label;
  if (isClinicSchedulePending(date) || date.slice(0, 4) > CLINIC_HOLIDAY_TABLE_END.slice(0, 4))
    return { title, kind: "pending", hours: "진료 일정 문의", detail: "방문 전 전화로 일정을 확인해 주세요." };
  if (isClinicClosedDay(date))
    return { title, kind: "closed", hours: "휴진", detail: "다른 날짜를 선택해 주세요." };
  const short = Boolean(holiday) || weekday === 0 || weekday === 6;
  return {
    title, kind: short ? "short" : "weekday",
    hours: holiday ? CLINIC_HOURS_HOLIDAY : short ? CLINIC_HOURS_WEEKEND : CLINIC_HOURS_WEEKDAY,
    cutoff: short ? CLINIC.receptionClose.weekendAndHoliday : CLINIC.receptionClose.weekday,
    detail: short ? "점심시간 없이 진료" : "점심시간 " + CLINIC_HOURS_LUNCH,
  };
}
