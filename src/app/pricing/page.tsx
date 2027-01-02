import type { ReactNode } from "react";
import { SpotRemovalPrices, PigmentationAreaPrices } from "@/components/SkinAreaPrices";
import Link from "next/link";
import SectionJumpNav from "@/components/SectionJumpNav";
import PageHeader from "@/components/ui/PageHeader";
import PriceTable from "@/components/ui/PriceTable";
import ConsultationActions from "@/components/ConsultationActions";
import JsonLd from "@/components/JsonLd";
import { buildGraph, faqEntities } from "@/lib/schema";
import { PRICING_VISIT_FAQS } from "@/lib/visit-guide";
import { pageMetadata } from "@/lib/page-metadata";
import { CLINIC, CLINIC_HOURS_WEEKDAY, CLINIC_HOURS_WEEKEND, CLINIC_HOURS_LUNCH } from "@/lib/clinic";
import { CARE_GUIDE } from "@/lib/care-guide";
import { HOME_VISIT, HOME_VISIT_PRICES } from "@/lib/home-visit";
import { LiftingPrices, HairRemovalPrices } from "@/components/SkinPrices";
import {
  PAIN_PRICES, PAIN_INSURANCE_NOTE, PHARMACOPUNCTURE_NOTE, CERTIFICATE_FEES,
  HERBAL_PRICES, HERBAL_INSURANCE_CONDITIONS, HERBAL_INSURANCE_LIMIT,
  DIET_PRICES, AFTERCARE_PRODUCTS,
  GENESIS_TONING, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, TONING_SESSION, painWon, won,
} from "@/lib/pricing";

const description = `일산한의원 초진 ${painWon(PAIN_PRICES.firstVisit)}, 단순추나 ${painWon(PAIN_PRICES.simpleChuna)}, 복잡추나 ${painWon(PAIN_PRICES.complexChuna)}. 보험한약·체질보약·다이어트·피부 시술 비용과 방문 소요 시간을 한눈에 확인하세요.`;
export const metadata = pageMetadata({ path: "/pricing", title: "진료비·시간 안내 | 통증·한약·피부 치료 비용", description });

function PriceSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-36 border-b border-line py-10 last:border-0 md:scroll-mt-24">
    <h2 className="font-serif text-2xl font-semibold text-ink">{title}</h2>
    <div className="mt-6 space-y-5 text-base leading-relaxed text-muted md:text-[15px]">{children}</div>
  </section>;
}
function DetailLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-block font-medium text-primary underline underline-offset-4">{children} →</Link>;
}

export default function PricingPage() {
  return <>
    <JsonLd graph={buildGraph({ path: "/pricing", name: "진료비·시간 안내 – 일산한의원", description, faq: faqEntities(PRICING_VISIT_FAQS) })} />
    <PageHeader badge="방문 전 안내" lead="진료비와 " accent="소요 시간" description="어떤 진료의 비용이 궁금하세요?" />
    <nav aria-label="자주 찾는 진료비" className="mx-auto grid max-w-4xl grid-cols-2 gap-2 px-5 py-5 sm:grid-cols-4">
      {[["#skin", "피부 시술"], ["#diet", "일산감비환"], ["#pain", "통증·추나·약침"], ["/accident#arrival", "자동차보험"]].map(([href,label]) =>
        <a key={href} href={href} className="flex min-h-12 items-center justify-center rounded-lg border border-line bg-surface text-sm font-semibold text-primary hover:underline">{label} →</a>)}
    </nav>
    <SectionJumpNav label="진료비 안내 항목" items={[["pain", "통증·추나·약침"], ["certificates", "제증명 수수료"], ["questions", "추가 비용·이용 질문"], ["home-visit", "방문진료"], ["herbal", "보험한약·체질보약"], ["diet", "일산감비환"], ["skin", "피부·제모·리프팅"], ["hours", "진료·접수 시간"]]} />
    <div className="mx-auto max-w-4xl px-6">
      <PriceSection id="pain" title="통증치료 · 추나 · 초음파 유도 약침">
        <p className="mb-5 leading-7 text-muted">추나 비용에는 기본 진료비가 포함됩니다. 초음파 유도하 약침은 비급여 비용이 별도로 듭니다.</p>
        <PriceTable caption="건강보험 진료 · 본인부담금" rows={[
          { name: "일반 근골격계 초진", price: painWon(PAIN_PRICES.firstVisit) },
          { name: "단순추나", includes: "기본 진료비 포함", price: painWon(PAIN_PRICES.simpleChuna) },
          { name: "복잡추나", includes: "기본 진료비 포함", price: painWon(PAIN_PRICES.complexChuna) },
        ]} />
        <p>{PAIN_INSURANCE_NOTE} 추나치료와 함께 받는 체외충격파는 비용을 따로 받지 않습니다.</p>
        <PriceTable caption="초음파 유도 약침 · 1회 비급여" rows={[
          { name: "기본 통원약침", includes: "포도당 5%", price: painWon(PAIN_PRICES.dextrose) },
          { name: "소염약침 · 봉침", includes: "각 1회", price: painWon(PAIN_PRICES.dextrose) },
          { name: "재생약침(PDRN) · 태반약침", includes: "각 1회", price: painWon(PAIN_PRICES.pdrn) },
        ]} />
        <p className="font-medium text-ink">{PHARMACOPUNCTURE_NOTE}</p>
        <div className="rounded-2xl bg-[var(--surface)] p-5">
          <h3 className="font-semibold text-ink">방문 시간과 기본 구성</h3>
          <p className="mt-3">{CARE_GUIDE.time}</p>
          <p className="mt-3">{CARE_GUIDE.basic}</p>
          <p className="mt-3">{CARE_GUIDE.extra}</p>
        </div>
        <DetailLink href="/autonomic/care#pharmacopuncture">자율신경 치료용 영지약침·태반약침 비용은 별도로 확인해 주세요</DetailLink>
        <div className="flex flex-wrap gap-5"><DetailLink href="/pain/acute#visit-guide">통증 치료 과정</DetailLink><DetailLink href="/pain/acute#physical-therapy">추가 물리치료실 이용</DetailLink><DetailLink href="/pain/chuna">추나치료 과정</DetailLink><DetailLink href="/pain/pharmacopuncture">초음파 유도하 약침치료 과정</DetailLink><DetailLink href="/accident">교통사고 자동차보험 안내</DetailLink></div>
      </PriceSection>
      <PriceSection id="certificates" title="제증명 수수료">
        <PriceTable caption="서류별 발급 비용" rows={CERTIFICATE_FEES.map(({ amount, ...row }) => ({
          ...row, price: painWon(amount),
        }))} />
      </PriceSection>
      <PriceSection id="questions" title="가격표를 보면서 궁금했던 점">
        <div className="space-y-3">{PRICING_VISIT_FAQS.map(faq => <details key={faq.q} className="faq-item group rounded-xl border border-line bg-white p-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">{faq.q}<span aria-hidden="true" className="shrink-0 group-open:rotate-45">＋</span></summary><p className="mt-4 text-base leading-[1.9] text-muted">{faq.a}</p></details>)}</div>
      </PriceSection>
      <PriceSection id="home-visit" title="집으로 찾아가는 방문진료">
        <p>거동이 불편해 내원이 어려운 분을 위한 한의 방문진료 시범사업 비용입니다. {HOME_VISIT.areaDetail}</p>
        <PriceTable caption="방문진료 · 본인부담금" rows={HOME_VISIT_PRICES.map(p => ({ name: p.label, includes: p.rate, price: p.price }))} />
        <p>{HOME_VISIT.costNote} 장기요양 1·2등급은 와상 여부를 확인하며, 산소치료·인공호흡기 요양비 급여 대상자도 15%가 적용됩니다.</p>
        <DetailLink href="/home-visit#cost">보험 적용 기준·포함 비용·방문 신청</DetailLink>
      </PriceSection>
      <PriceSection id="herbal" title="보험한약 · 체질보약">
        <PriceTable caption="건강보험 한약" rows={[{ name: "10일 처방", includes: "건강보험 적용 후 본인부담금", price: HERBAL_PRICES.insuredTenDays }]} />
        <p>적용 대상은 {HERBAL_INSURANCE_CONDITIONS.join("·")}입니다. {HERBAL_INSURANCE_LIMIT}</p>
        <DetailLink href="/herbal/insurance">보험한약 대상 질환과 질문</DetailLink>
        <PriceTable caption="체질보약 · 비급여 한약" rows={[
          { name: "1개월", includes: "60팩", price: won(HERBAL_PRICES.oneMonth) },
          { name: "2개월", price: won(HERBAL_PRICES.twoMonths) },
          { name: "3개월", price: won(HERBAL_PRICES.threeMonths) },
        ]} />
        <p>{CARE_GUIDE.herbalProcess} {CARE_GUIDE.herbalTiming}</p>
        <DetailLink href="/herbal/tonic">체질맞춤·두통·어지럼·갱년기 한약</DetailLink>
      </PriceSection>
      <PriceSection id="diet" title="일산감비환 · 다이어트">
        <PriceTable caption="일산감비환 · 1상자 100포" rows={[
          { name: "노랑 감비환", price: won(DIET_PRICES.yellow) },
          { name: "분홍 감비환", price: won(DIET_PRICES.pink) },
        ]} />
        <p>첫 상담은 약 {DIET_PRICES.consultationMinutes}분입니다. 식사·수면 패턴과 복용 중인 약을 확인하고 처방을 상담합니다. 접수나 추가 검사 시간은 별도입니다.</p>
        <p>100포는 하루 1포 기준 100일, 하루 2포 기준 50일 분량입니다. 복용량은 진료 후 정합니다.</p>
        <DetailLink href="/diet/program">일산감비환 처방과 복용 안내</DetailLink>
      </PriceSection>
      <PriceSection id="skin" title="잡티제거 · 맞춤 레이저 · 토닝관리 · 리프팅 · 제모">
        <nav aria-label="피부 진료비 바로가기" className="flex flex-wrap gap-3">
          <Link href="#pigmentation" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-4 font-medium text-primary">색소·홍조·재생치료</Link>
          <Link href="#toning" className="inline-flex min-h-11 items-center rounded-xl border border-line bg-white px-4 font-medium text-primary">제네시스 토닝</Link>
        </nav>
        <SpotRemovalPrices />
        <p>시술 전 거울로 제거할 부위를 함께 짚고 기본 비용과 추가 비용을 안내합니다. 시술 시간은 부위와 개수에 따라 방문 전 안내해드립니다.</p>
        <p>재생크림은 별도 구매입니다. {AFTERCARE_PRODUCTS.map(p => `${p.name} ${p.volume} ${won(p.price)}`).join(" · ")}.</p>
        <DetailLink href="/skin/spot">잡티제거 과정과 관리</DetailLink>
        <h3 id="pigmentation" className="scroll-mt-36 pt-6 text-xl font-bold text-ink">색소·홍조·재생치료</h3>
        <p>색소·홍조·실핏줄·피부결을 살펴 필요한 레이저를 선택하는 맞춤 치료입니다.</p>
        <PigmentationAreaPrices />
        <p>{PIGMENTATION_PRICES.selection}</p>
        <p>선택한 부위와 시술 범위에 맞춰 상담·준비·시술에 필요한 시간을 안내합니다.</p>
        <DetailLink href="/skin/pigmentation">색소·홍조·재생 맞춤 치료 안내</DetailLink>
        <h3 id="toning" className="scroll-mt-36 pt-6 text-xl font-bold text-ink">제네시스 토닝</h3>
        <PriceTable caption={`${TONING_SESSION} · 비급여 · 부가세 포함`} rows={[
          { name: GENESIS_TONING.name, includes: `${SKIN_LASER_AFTERCARE} 포함`, price: painWon(GENESIS_TONING.price) },
        ]} />
        <DetailLink href="/skin/toning">제네시스 토닝 구성과 관리 방법</DetailLink>
        <h3 className="pt-6 text-xl font-bold text-ink">슈링크·볼뉴머 리프팅</h3>
        <LiftingPrices />
        <DetailLink href="/skin/lifting">더블리프팅 시술 간격과 장비별 샷 수 안내</DetailLink>
        <h3 className="pt-6 text-xl font-bold text-ink">남녀 공통 얼굴 제모</h3>
        <HairRemovalPrices />
        <DetailLink href="/skin/hair-removal">엘리멘트 TL 제모·면도·관리 안내</DetailLink>
      </PriceSection>
      <PriceSection id="hours" title="진료시간과 접수 마감">
        <dl className="space-y-3 text-base text-ink">
          <div className="flex flex-wrap justify-between gap-2"><dt>평일</dt><dd>{CLINIC_HOURS_WEEKDAY}</dd></div>
          <div className="flex flex-wrap justify-between gap-2"><dt>토·일·공휴일</dt><dd>{CLINIC_HOURS_WEEKEND}</dd></div>
          <div className="flex flex-wrap justify-between gap-2"><dt>평일 점심시간</dt><dd>{CLINIC_HOURS_LUNCH}</dd></div>
        </dl>
        <p className="font-semibold text-ink">{CLINIC.receptionNote}</p>
        <p>주말·공휴일은 점심시간 없이 진료합니다. {CLINIC.holidayClosedNote} {CLINIC.closedNote}</p>
        <div className="flex flex-wrap gap-x-5">
          <DetailLink href="/night">평일 야간진료</DetailLink>
          <DetailLink href="/sunday">일요일·공휴일 진료</DetailLink>
          <DetailLink href="/examination">검사 비용과 준비사항</DetailLink>
        </div>
        <DetailLink href="/contact">위치·주차·방문 준비 안내</DetailLink>
      </PriceSection>
    </div>
    <section className="bg-[var(--surface)] px-6 py-12 text-center">
      <h2 className="font-serif text-2xl font-semibold text-ink">내 진료의 비용과 시간이 궁금하신가요?</h2>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">불편한 부위와 받고 싶은 진료, 방문 희망 시간을 카카오톡으로 남겨주세요. 진료시간에 담당 원장님과 상담하실 수 있도록 연결해 드립니다.</p>
      <ConsultationActions directions className="mt-6" />
    </section>
  </>;
}
