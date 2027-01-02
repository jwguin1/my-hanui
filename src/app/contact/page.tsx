import VisitDate from "@/components/VisitDate";
import { koreaToday } from "@/lib/visit-day";
import { ClinicPhotoGallery } from "@/components/ClinicPhoto";
import VisitBooking from "./_components/VisitBooking";
import ConsultationActions from "@/components/ConsultationActions";
import CalendarDate from "@/components/ClinicCalendarDate";
import Link from "next/link";
import type { Metadata } from "next";
import SectionReveal from "@/components/SectionReveal";
import PillButton from "@/components/ui/PillButton";
import { pageMetadata } from "@/lib/page-metadata";
import DoctorSchedule from "@/components/DoctorSchedule";
import { CAROUSEL_TARGETS } from "@/lib/carousel-targets";
import {
  CLINIC,
  CLINIC_ADDRESS_STREET,
  CLINIC_HOURS_LUNCH,
  CLINIC_HOURS_WEEKDAY,
  CLINIC_HOURS_WEEKEND,
  CLINIC_WEEKEND_HOLIDAY_LABEL,
  isPublicHoliday,
  upcomingClinicClosedDates,
  upcomingClinicHolidaySchedules,
} from "@/lib/clinic";
import JsonLd from "@/components/JsonLd";
import { buildGraph } from "@/lib/schema";
import ClinicMap from "@/components/ClinicMap";

import { BannerPhoto } from "@/components/PageHeroBanner";
import SectionBadge from "@/components/ui/SectionBadge";
import TwoTone from "@/components/ui/TwoTone";
import { MapPin } from "@/components/ui/icons";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: CAROUSEL_TARGETS.contact.title,
  description:
    `${CLINIC_ADDRESS_STREET} ${CLINIC.building}. ${CLINIC.transit}. ${CLINIC.parking}. 평일 ${CLINIC_HOURS_WEEKDAY}, ${CLINIC_WEEKEND_HOLIDAY_LABEL} ${CLINIC_HOURS_WEEKEND}. ${CLINIC.tel}.`,
  ogTitle: "오시는 길 – 일산한의원 위치, 진료시간",
  ogDescription:
    `${CLINIC.building}. 풍산역 도보 1분. ${CLINIC.parking}. ${CLINIC.tel}.`,
});

const graph = buildGraph({
  path: "/contact",
  name: `${CAROUSEL_TARGETS.contact.title} | 일산한의원`,
  description:
    `${CLINIC_ADDRESS_STREET} ${CLINIC.building}. ${CLINIC.transit}. ${CLINIC.parking}. 평일 ${CLINIC_HOURS_WEEKDAY}, ${CLINIC_WEEKEND_HOLIDAY_LABEL} ${CLINIC_HOURS_WEEKEND}. ${CLINIC.tel}.`,
  image: CAROUSEL_TARGETS.contact.hero.src,
});

export default function ContactPage() {
  const now = new Date();
  const upcomingClosures = upcomingClinicClosedDates(now).slice(0, 5);
  const holidays = upcomingClinicHolidaySchedules(now).slice(0, 2);
  return (
    <>
      <JsonLd graph={graph} />
      <header id="directions" className="scroll-mt-24 bg-surface">
        <div className="mx-auto grid max-w-[1200px] items-center gap-6 px-5 py-7 md:grid-cols-[1fr_1.3fr] md:px-8 md:py-10 xl:grid-cols-[1fr_680px]">
          <div>
            <SectionBadge icon={<MapPin size={15} />} label={CLINIC.building} />
            <div className="mt-4"><TwoTone as="h1" lead="오시는 " accent="길" /></div>
            <p className="mt-3 font-semibold text-ink">{CLINIC_ADDRESS_STREET}</p>
            <p className="mt-2 leading-7 text-muted">{CLINIC.transit}<br />{CLINIC.building} · {CLINIC.parking}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <PillButton href="https://naver.me/IItclnGB" variant="solid" icon={<MapPin size={18} />}>네이버 지도·길찾기 →</PillButton>
              <PillButton href="#parking" variant="outline">주차 안내 ↓</PillButton>
            </div>
            <Link className="mt-1 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4" href="/doctor#weekly-schedule">의료진 진료 시간표 →</Link>
          </div>
          <BannerPhoto page="contact" sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 53vw, 680px"
            className="mx-auto block aspect-[1.8] h-auto w-full max-w-[680px] rounded-2xl object-cover object-top" />
        </div>
      </header>
      <section className="mx-auto max-w-[1100px] px-5 pb-3 md:px-8">
        <div id="parking" className="mt-7 grid scroll-mt-24 items-start gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">풍산역에서 한의원까지</h2>
            <p className="mt-2 leading-7 text-muted">경의중앙선 풍산역 2번 출구로 나오세요. 이마트 풍산점까지 약 100m, 걸어서 1분 거리입니다. 3층 에스컬레이터 앞에서 일산한의원 간판을 찾으세요.</p>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-ink">자가용 · 3시간 무료주차</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 leading-7 text-muted marker:font-semibold marker:text-primary">
              <li>내비게이션에 ‘이마트 풍산점’을 입력하세요.</li>
              <li>이마트 <strong className="text-ink">4·5·6·7층</strong>에 주차하세요.</li>
              <li>엘리베이터로 <strong className="text-ink">3층</strong>에 내려 왼쪽 끝으로 오세요.</li>
            </ol>
            <Link href="#arrival-photos" className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">3층 입구와 접수대 사진 보기 →</Link>
          </div>
          <VisitDate initial={koreaToday(now)} />
        </div>
        <nav aria-label="방문 시간과 검사 안내" className="my-3 flex flex-wrap gap-x-6 font-semibold text-primary underline underline-offset-4">
          <Link href="/night" className="inline-flex min-h-11 items-center">평일 야간진료</Link>
          <Link href="/sunday" className="inline-flex min-h-11 items-center">일요일·공휴일 진료</Link>
          <Link href="/examination" className="inline-flex min-h-11 items-center">초음파·혈액검사 준비</Link>
          <Link href="#before-visit" className="inline-flex min-h-11 items-center">휴진일 확인</Link>
        </nav>
        <ClinicPhotoGallery photos={["entrance", "reception"]} title="3층 엘리베이터에서 내리면 왼쪽 끝입니다" id="arrival-photos" />
        <VisitBooking />
        <div id="from-unjeong" className="mt-6 scroll-mt-24">
          <h2 className="text-xl font-semibold text-ink">파주 운정에서 오시는 길</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-muted">운정역에서 일산 방면 경의중앙선 일반열차를 타세요. 야당·탄현·일산역을 지나 네 번째 역인 풍산역에서 내리시면 됩니다. 2번 출구로 나와 이마트 풍산점 3층으로 올라오세요.</p>
          <p className="mt-2 max-w-3xl text-base leading-7 text-muted">차로 오실 때는 내비게이션에 ‘이마트 풍산점’을 입력하세요. 주차 후 엘리베이터로 3층에 내려 왼쪽 끝으로 오세요. <strong className="font-semibold text-ink">{CLINIC.parkingDetail}</strong></p>
          <p className="mt-2 text-base leading-7 text-ink">{CLINIC.receptionNote}</p>
        </div>
        <div>
          <DoctorSchedule embedded />
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">원하는 원장님과 방문 시간을 <a href={CLINIC.kakaoHref} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">카카오톡</a>이나 <a href={CLINIC.telHref} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">전화 {CLINIC.tel}</a>로 알려주세요.</p>
          <nav aria-label="진료 예약 전 확인" className="mt-2 flex flex-wrap gap-x-6 font-semibold text-primary underline underline-offset-4">
            <Link href="#before-visit" className="inline-flex min-h-11 items-center">진료일·휴진일 확인</Link>
            <Link href="/pricing#pain" className="inline-flex min-h-11 items-center">초음파 유도 약침 비용</Link>
            <a href={CLINIC.kakaoHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">피부 시술 카카오톡 문의 ↗</a>
          </nav>
        </div>
        <nav aria-label="김포·은평에서 오시는 길" className="mt-5 flex flex-wrap gap-x-6 border-t border-line pt-2 font-semibold text-primary underline underline-offset-4">
          <Link href="/contact/gimpo" className="inline-flex min-h-11 items-center">김포에서 오시는 길</Link>
          <Link href="/contact/eunpyeong" className="inline-flex min-h-11 items-center">서울 은평에서 오시는 길</Link>
        </nav>
      </section>

      {/* Naver Map */}
      <section className="section-padding !py-6">
        <SectionReveal>
          <ClinicMap />
          <p className="mt-6 text-center text-sm text-muted">방문 전 궁금한 점은 카카오톡으로 편하게 남겨주세요.</p>
          <div id="consultation" className="scroll-mt-24"><ConsultationActions className="mt-4" /></div>

        </SectionReveal>
      </section>


      {/* Info Cards */}
      <section className="section-padding">
        <SectionReveal>
          <div className="mx-auto max-w-2xl">
            {/* 진료시간 */}
            <div className="card p-7">
              <p className="text-base font-medium tracking-wide text-accent">
                진료시간
              </p>
              <ul className="mt-3 space-y-2 text-base">
                <li className="flex justify-between">
                  <span className="text-text-muted">월 – 금</span>
                  <span className="text-text">{CLINIC_HOURS_WEEKDAY}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-text-muted">
                    {CLINIC_WEEKEND_HOLIDAY_LABEL}
                  </span>
                  <span className="text-text">{CLINIC_HOURS_WEEKEND}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-text-muted">점심 (평일)</span>
                  <span className="text-text-muted">{CLINIC_HOURS_LUNCH}</span>
                </li>
              </ul>
              <p className="mt-3 text-base text-accent">
                주말·공휴일은 점심시간 없이 진료
              </p>
              {/* 명절 휴진 — 「토·일·공휴일 16:00까지」만으로는 드러나지 않는다.
                  문안은 clinic.ts 가 정본이다. */}
              <p className="mt-2 text-base text-text-muted">{CLINIC.closedNote}</p>
              <p className="mt-1 text-base text-accent">{CLINIC.holidayClosedNote}</p>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section id="before-visit" className="scroll-mt-24 mx-auto max-w-5xl px-6 py-10">
        <h2 className="font-serif text-2xl font-semibold text-ink">오늘 방문하시기 전에</h2>
        <div className="mt-5 rounded-xl border border-line bg-surface p-5">
          <h3 className="font-semibold text-ink">다가오는 휴진일</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {upcomingClosures.map((date) => (
              <li key={date} className="rounded-lg border border-line bg-card px-3 py-2 text-sm font-semibold text-ink">
                <CalendarDate date={date} />
              </li>
            ))}
          </ul>
        </div>
        <div id="holiday-schedule" className="mt-5 scroll-mt-24 rounded-xl border border-line bg-card p-5">
            <h3 className="font-semibold text-ink">설·추석 진료 일정</h3>
            {holidays.length === 0 && <p className="mt-2 text-muted">다음 명절의 진료 날짜는 이곳에 안내합니다.</p>}
            <ul className="mt-3 divide-y divide-line text-base leading-relaxed">
              {holidays.map(({ date, name, makeupWednesdays }) => (
                <li key={date} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-semibold text-ink">{date.slice(0, 4)}년 {name}</p>
                  <p className="mt-1"><CalendarDate date={date} /> {name} 당일 휴진</p>
                  {makeupWednesdays.length === 1 ? (
                    <p className="mt-1 text-primary"><CalendarDate date={makeupWednesdays[0]} /> 진료 {isPublicHoliday(makeupWednesdays[0]) ? CLINIC_HOURS_WEEKEND : CLINIC_HOURS_WEEKDAY}</p>
                  ) : (
                    <p className="mt-1 text-muted"><CalendarDate date={makeupWednesdays[0]} /> 또는 <CalendarDate date={makeupWednesdays[1]} />에 진료합니다. 진료일이 정해지면 이곳에 공지합니다.</p>
                  )}
                </li>
              ))}
            </ul>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-line bg-card p-5"><h3 className="font-semibold text-ink">접수 마감</h3><p className="mt-3 leading-relaxed text-muted">{CLINIC.receptionNote}</p><p className="mt-2 text-sm text-muted">진료 종료는 평일 오후 8시, 토·일·공휴일 오후 4시입니다.</p></div>
          <div className="rounded-xl border border-line bg-card p-5"><h3 className="font-semibold text-ink">당일 진료·원장 예약</h3><p className="mt-3 leading-relaxed text-muted">침 치료는 예약 없이 당일 방문하실 수 있습니다. 피부 시술이나 특정 원장의 진료를 원하시면 카카오톡으로 희망 시간을 알려주세요.</p></div>
          <div className="rounded-xl border border-line bg-card p-5"><h3 className="font-semibold text-ink">미리 챙겨오세요</h3><p className="mt-3 leading-relaxed text-muted">다른 병원 검사 결과와 복용 중인 약을 알려주시면 진료에 도움이 됩니다.</p></div>
        </div>
        <p className="mt-5 leading-relaxed text-muted">카카오톡에는 {CLINIC.consultationPrompt}</p>
      </section>



    </>
  );
}
