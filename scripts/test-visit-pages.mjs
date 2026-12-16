import test from "node:test";
import assert from "node:assert/strict";
import { koreaToday, suggestedVisitDate, visitDay } from "../src/lib/visit-day.ts";
import { CLINIC_DATED_HOURS } from "../src/lib/clinic.ts";

test("날짜 변경은 한국 자정 기준", () => {
  assert.equal(koreaToday(new Date("2026-12-22T14:59:59Z")), "2026-12-22");
  assert.equal(koreaToday(new Date("2026-12-22T15:00:00Z")), "2026-12-23");
  assert.equal(visitDay("2026-02-30"), null);
  assert.equal(visitDay(""), null);
});
test("평일·일요일·평일 공휴일의 접수 구분", () => {
  assert.equal(visitDay("2026-12-21").cutoff, "19:30");
  assert.equal(visitDay("2026-12-20").cutoff, "15:30");
  assert.equal(visitDay("2026-12-25").cutoff, "15:30");
  assert.equal(visitDay("2026-12-25").hours, "10:00 – 16:00");
});
test("휴진일·대체 진료·미확정 날짜를 분리", () => {
  assert.equal(visitDay("2026-12-23").kind, "closed");
  assert.equal(visitDay("2027-02-07").kind, "closed");
  assert.equal(visitDay("2027-02-10").kind, "weekday");
  assert.equal(visitDay("2027-09-08").kind, "pending");
  assert.equal(visitDay("2027-09-22").cutoff, undefined);
  assert.equal(visitDay("2099-01-01").kind, "pending");
});
test("안내별 기본 날짜와 명절 일요일 휴진", () => {
  assert.equal(suggestedVisitDate("2026-12-16", "sunday"), "2026-12-20");
  assert.equal(suggestedVisitDate("2027-02-06", "sunday"), "2027-02-07");
  assert.equal(suggestedVisitDate("2026-12-25", "night"), "2026-12-28");
  assert.equal(suggestedVisitDate("2026-12-23", "today"), "2026-12-23");
});
test("구조화 데이터의 날짜별 예외와 일치", () => {
  for (const row of CLINIC_DATED_HOURS)
    assert.equal(visitDay(row.date).kind, row.open ? "short" : "closed", row.date);
});
