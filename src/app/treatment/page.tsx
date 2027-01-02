import ClinicPatientQuestions from "@/components/ClinicPatientQuestions";
import { clinicFaqItems } from "@/lib/clinic-patient-questions";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ConsultationActions from "@/components/ConsultationActions";
import ClinicCalendarDate from "@/components/ClinicCalendarDate";
import JsonLd from "@/components/JsonLd";
import { buildGraph, faqEntities } from "@/lib/schema";
import { pageMetadata } from "@/lib/page-metadata";
import { CARE_GUIDE } from "@/lib/care-guide";
import { CLINIC, CLINIC_WEEKEND_HOLIDAY_LABEL, upcomingClinicClosedDates } from "@/lib/clinic";
import { GENESIS_TONING, PAIN_PRICES, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, TONING_SESSION, painWon } from "@/lib/pricing";

import { HOME_VISIT } from "@/lib/home-visit";

const description = "건강보험 추나치료, 초음파 유도 약침, 한약과 피부레이저 진료를 안내합니다. 근골격계·상복부·경동맥·갑상선 초음파, 혈액·소변검사도 원내에서 받으실 수 있습니다.";
export const revalidate = 3600;
export const metadata: Metadata = pageMetadata({ path: "/treatment", title: "진료 안내 | 기본 치료·추나·약침·한약", description });
const treatments = [
  { title: "방문진료", body: `거동이 불편해 한의원에 오기 어려운 분을 위해 한의사가 집으로 찾아갑니다. ${HOME_VISIT.area}에서 상담하실 수 있습니다. ${HOME_VISIT.areaNote}`, note: "한의 방문진료 시범사업 참여기관 · 건강보험·의료급여 적용", href: "/home-visit", label: "방문 대상·비용·상담 신청" },
  { title: "기본 통증 치료", body: `${CARE_GUIDE.basic} ${CARE_GUIDE.time}`, note: `일반 근골격계 초진 본인부담금 ${painWon(PAIN_PRICES.firstVisit)}`, href: "/pain/acute", label: "통증 치료 과정과 비용" },
  { title: "추나치료", body: CARE_GUIDE.selection, note: `단순추나 ${painWon(PAIN_PRICES.simpleChuna)} · 복잡추나 ${painWon(PAIN_PRICES.complexChuna)}. 건강보험 적용 후 본인부담금이며 기본 진료비가 포함됩니다.`, href: "/pain/chuna", label: "추나치료 과정과 비용" },
  { title: "초음파 유도 약침", body: "진찰과 초음파 검사로 필요한 부위를 확인하고 약침 치료를 계획합니다. 기본 통원약침은 포도당 5%를 사용하며, PDRN 약침도 시행합니다.", note: `1회 비급여 비용: 기본 통원약침 ${painWon(PAIN_PRICES.dextrose)} · PDRN 약침 ${painWon(PAIN_PRICES.pdrn)}. 보험 진료비는 별도입니다.`, href: "/pain/pharmacopuncture", label: "초음파 유도하 약침치료와 비용" },
  { title: "추가 물리치료실", body: CARE_GUIDE.extra, note: "추가 물리치료까지 받으시면 접수부터 전체 약 1시간 10분입니다.", href: "/pain/acute#visit-guide", label: "방문 시간과 이용 안내" },
  { title: "보험한약", body: "소화불량·생리통 등 건강보험 대상 6개 질환의 진단과 적용 여부를 확인해 처방합니다.", note: "10일 처방 본인부담금 4만원대", href: "/herbal/insurance", label: "6개 대상 질환과 보험 적용" },
  { title: "체질보약", body: `${CARE_GUIDE.herbalProcess} ${CARE_GUIDE.herbalTiming}`, note: "체질맞춤보약 · 두통·어지럼 · 갱년기 한약", href: "/herbal/tonic", label: "비급여 한약 구성과 가격" },
  { title: PIGMENTATION_PRICES.facePackage, body: "흑자·홍조·주근깨가 있는 부위를 진찰해 시술 범위와 레이저를 정합니다.", note: `얼굴 전체 1회 ${painWon(PIGMENTATION_PRICES.single)} · ${SKIN_LASER_AFTERCARE} 포함`, href: "/skin/pigmentation", label: "부위별 치료 과정과 가격" },
  { title: GENESIS_TONING.name, body: "노블린 1064nm 롱펄스 레이저로 얼굴 전반의 피부결을 관리합니다.", note: `${TONING_SESSION} ${painWon(GENESIS_TONING.price)} · ${SKIN_LASER_AFTERCARE} 포함`, href: "/skin/toning", label: "제네시스 토닝 구성과 관리 방법" },
];
export default function TreatmentPage() {
  const [nextClosure] = upcomingClinicClosedDates();
  return <>
    <JsonLd graph={buildGraph({ path: "/treatment", name: "진료 안내 – 일산한의원", description, faq: faqEntities(clinicFaqItems("/treatment")) })} />
    <PageHeader badge="진료 안내" lead="어떤 진료를 " accent="찾으세요?" />
    <nav aria-label="주요 진료" className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-5 py-6 sm:grid-cols-4">
      {[["피부미용","/skin"],["다이어트","/diet/program"],["교통사고","/accident"],["통증진료","/pain"]].map(([name,href])=><Link key={href} href={href} className="rounded-lg border border-line bg-card px-3 py-4 text-center font-semibold text-primary hover:bg-surface">{name} →</Link>)}
    </nav>
    <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 px-6 pt-2 text-center">
      <Link href="/examination" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">검사 항목과 금식·준비사항 →</Link>
      <a href="#patient-faq" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">원내 초음파·혈액검사와 건강보험 추나 안내</a></div>
    <div className="mx-auto grid max-w-5xl gap-5 px-6 py-10 md:grid-cols-2">{treatments.map(t => <section key={t.title} className="rounded-2xl border border-line bg-card p-6"><h2 className="font-serif text-xl font-semibold text-ink">{t.title}</h2><p className="mt-4 text-base leading-relaxed text-muted">{t.body}</p><p className="mt-4 text-sm font-medium leading-relaxed text-ink">{t.note}</p><Link href={t.href} className="mt-5 inline-block text-primary underline underline-offset-4">{t.label} →</Link></section>)}</div>
    <ClinicPatientQuestions path="/treatment" />
    <nav aria-label="다른 진료 안내" className="mx-auto flex max-w-5xl flex-wrap gap-5 px-6 pb-10 text-primary"><Link href="/accident">교통사고 →</Link><Link href="/diet/program">일산감비환 · 다이어트 →</Link><Link href="/skin/spot">잡티제거 →</Link><Link href="/skin/hair-removal">얼굴·수염 제모 →</Link><Link href="/skin/lifting">슈링크·볼뉴머 리프팅 →</Link><Link href="/aftercare">치료 후 관리 →</Link></nav>
    <section className="bg-surface px-5 py-12 text-center">
      <h2 className="text-xl font-semibold text-ink">방문 전 접수시간을 확인하세요</h2>
      <p className="mt-4 text-base leading-7 text-ink">{CLINIC.receptionNote}</p>
      <p className="mt-1 text-base leading-7 text-muted">진료 종료는 평일 {CLINIC.hours.weekdayAfternoon.closes}, {CLINIC_WEEKEND_HOLIDAY_LABEL} {CLINIC.hours.weekend.closes}입니다.</p>
      {nextClosure && <p className="mt-3 text-base font-semibold text-ink">가장 가까운 휴진일 · <ClinicCalendarDate date={nextClosure} /></p>}
      <nav aria-label="방문할 날짜 확인" className="mt-1 flex flex-wrap justify-center gap-x-6 text-primary underline underline-offset-4">
        <Link className="inline-flex min-h-11 items-center" href="/doctor#weekly-schedule">원장별 진료 시간표</Link>
        <Link className="inline-flex min-h-11 items-center" href="/contact#before-visit">휴진일과 명절 진료</Link>
      </nav>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">원하는 원장과 방문 희망일을 알려주시면 예약을 안내해 드립니다.</p>
      <ConsultationActions directions className="mt-6" />
    </section>
  </>;
}
