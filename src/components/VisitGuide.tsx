import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import DoctorSchedule from "@/components/DoctorSchedule";
import CalendarDate from "@/components/ClinicCalendarDate";
import VisitDate from "@/components/VisitDate";
import GuideQuestions, { type GuideQuestion } from "@/components/GuideQuestions";
import SectionBadge from "@/components/ui/SectionBadge";
import { Clock } from "@/components/ui/icons";
import { CLINIC, CLINIC_HOURS_WEEKDAY, CLINIC_HOURS_WEEKEND, CLINIC_HOURS_LUNCH, upcomingClinicClosedDates } from "@/lib/clinic";
import { koreaToday } from "@/lib/visit-day";
import { buildGraph, faqEntities } from "@/lib/schema";

type VisitGuideProps = {
  path: "/sunday" | "/night";
  title: string;
  description: string;
  questions: GuideQuestion[];
  children: React.ReactNode;
};

const linkStyle = "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";

export default function VisitGuide({ path, title, description, questions, children }: VisitGuideProps) {
  const weekend = path === "/sunday";
  const now = new Date();
  const closures = upcomingClinicClosedDates(now).slice(0, 4);
  return (
    <>
      <JsonLd graph={buildGraph({ path, name: title, description, faq: faqEntities(questions) })} />
      <section className="bg-surface">
        <div className="mx-auto grid max-w-5xl items-center gap-6 px-5 py-8 md:grid-cols-[1.3fr_1fr] md:gap-12 md:py-14">
          <div>
            <SectionBadge icon={<Clock size={16} />} label="일산한의원 · 풍산역 2번 출구" />
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink md:text-4xl">
              {weekend ? "일요일·공휴일 진료" : "평일 야간진료"}
            </h1>
            <p className="mt-5 text-3xl font-bold tabular-nums text-primary md:text-4xl">{weekend ? CLINIC_HOURS_WEEKEND : CLINIC_HOURS_WEEKDAY}</p>
            <p className="mt-2 text-lg font-semibold text-ink">접수 마감 {weekend ? CLINIC.receptionClose.weekendAndHoliday : CLINIC.receptionClose.weekday}</p>
            <p className="mt-1 leading-7 text-muted">{weekend ? "토요일도 같은 시간에 점심시간 없이 진료합니다." : "평일 점심시간 " + CLINIC_HOURS_LUNCH + " · 공휴일은 단축 진료합니다."}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted">{CLINIC.closedNote} {CLINIC.holidayClosedNote}</p>
            <nav aria-label="다른 진료시간과 위치" className="mt-2 flex flex-wrap gap-x-5">
              <Link className={linkStyle} href={weekend ? "/night" : "/sunday"}>{weekend ? "평일 야간진료" : "주말·공휴일 진료"}</Link>
              <Link className={linkStyle} href="/contact#parking">오시는 길·주차</Link>
            </nav>
          </div>
          <VisitDate initial={koreaToday(now)} mode={weekend ? "sunday" : "night"} />
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-5 pb-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line py-4 text-sm">
          <strong className="text-ink">다가오는 휴진일</strong>
          {closures.map(date => <CalendarDate key={date} date={date} />)}
          <Link className={linkStyle} href="/contact#holiday-schedule">명절 일정 확인 →</Link>
        </div>
        <section className="my-9 grid gap-7 md:grid-cols-2">{children}</section>
        <div className="rounded-2xl bg-surface p-5 leading-7">
          <h2 className="text-lg font-semibold text-ink">{CLINIC.building} · {CLINIC.parking}</h2>
          <p className="mt-1 text-muted">{CLINIC.transit}입니다. 차량은 이마트 4~7층에 주차하고 엘리베이터로 3층에 내려 왼쪽 끝으로 오세요.</p>
          <div className="flex flex-wrap gap-x-5">
            <a href="https://naver.me/IItclnGB" className={linkStyle}>네이버 길찾기 →</a>
            <a href={CLINIC.telHref} className={linkStyle}>전화 {CLINIC.tel}</a>
            <a href={CLINIC.kakaoHref} className={linkStyle}>카카오톡 상담</a>
          </div>
        </div>
        <DoctorSchedule embedded />
        <p className="mt-2 text-sm leading-6 text-muted">위 표는 정규 진료 요일입니다. 공휴일이나 특정 원장님의 저녁 진료는 방문 전에 문의해 주세요.</p>
      </div>
      <GuideQuestions questions={questions} />
    </>
  );
}
