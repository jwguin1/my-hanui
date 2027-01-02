import { videoCover } from "@/lib/video-cover";
import MobileConsultationBar from "@/components/MobileConsultationBar";
import Image from "next/image";
import styles from "@/components/Visit.module.css";
import { PainBodyLinks } from "@/components/PainSymptomFinder";
import ConsultationActions from "@/components/ConsultationActions";
import Link from "next/link";

import Hero from "@/components/Hero";

import { VISIT_FAQS } from "@/lib/visit-guide";
import SectionReveal from "@/components/SectionReveal";
import VerifyClinicSection from "@/components/VerifyClinicSection";
import SectionBadge from "@/components/ui/SectionBadge";
import TwoTone from "@/components/ui/TwoTone";
import {
  Clock,
  HelpCircle,
  MapPin,
  PlayerPlay,
} from "@/components/ui/icons";
import { fetchLatestVideos } from "@/lib/youtube";
import { SITE_URL } from "@/lib/categories";
import {
  CLINIC,
  CLINIC_ADDRESS_STREET,
  CLINIC_HOURS_LUNCH,
  CLINIC_HOURS_WEEKDAY,
  CLINIC_HOURS_WEEKEND,
  CLINIC_WEEKEND_HOLIDAY_LABEL,
  HOME_TITLE, HOME_DESCRIPTION,
} from "@/lib/clinic";
import JsonLd from "@/components/JsonLd";
import {
  buildGraph,
  faqEntities,
  itemListNode,
} from "@/lib/schema";

import { SITE_VERIFICATION } from "@/lib/site-verification";

export const metadata = { verification: SITE_VERIFICATION };

// 첫 화면에는 방문 전 핵심 질문만 노출하며, 화면과 FAQ 스키마를 함께 유지한다.
const FAQS = [
  { ...VISIT_FAQS[0], q: "예약 없이 방문해도 되나요?", a: `예약 없이 당일 침·물리치료를 받으실 수 있습니다. ${CLINIC.receptionNote}` },
  { ...VISIT_FAQS[1], q: "통증치료는 얼마나 걸리나요?" },
  { ...VISIT_FAQS[3], q: "통증 초진 진료비는 얼마인가요?" },
  { ...VISIT_FAQS[4], q: "보험한약은 얼마인가요?" },
];

/**
 * 진료 실적 수치.
 *
 * 숫자만 크게 띄우면 기간도 근거도 없는 광고 문구로 읽힌다.
 * **산출 기준(개원 이래 · 원내 진료기록)은 TRUST_STATS_SOURCE 로 반드시 함께 노출한다.**
 * 수치를 고칠 때 기준도 같이 확인할 것.
 */
const TRUST_STATS = [
  { value: "13,000", unit: "명", label: "내원 환자 수 (실인원)" },
  { value: "80,000", unit: "회", label: "총 내원 횟수" },
  { value: "9,000", unit: "건+", label: "다이어트 처방 건수" },
];

/**
 * 위 수치의 산출 기준. 화면에서 TRUST_STATS 바로 아래에 함께 노출한다.
 * 기간과 근거가 붙어야 과장 광고 소지가 사라지고, AI 가 인용할 수 있는 형태가 된다.
 */
const TRUST_STATS_SOURCE = `${CLINIC.foundingYear}년 개원 이래 누적 · 원내 진료기록(EMR) 기준`;

// 최신 발행일 대신 첫 방문자의 관심 분야를 기준으로 선택한다.
// 화면과 ItemList는 같은 배열을 사용한다. 실제 질문 빈도 순위를 의미하지 않는다.
const RECOMMENDED_READINGS = [
  { category: "통증치료", title: "허리는 안 아픈데 다리만 저려요, 디스크일까요?", href: "/pain/다리만-저릴때-허리디스크" },
  { category: "기능성 소화불량", title: "위내시경은 정상인데 소화가 안 돼요. 왜 그럴까요?", href: "/blog/내시경-정상-기능성소화불량" },
  { category: "일산감비환", title: "일산감비환, 얼마나 먹어야 하고 비용은 어느 정도인가요?", href: "/diet/다이어트한약-기간과-비용" },
  { category: "피부 · 미용", title: "롱펄스 제네시스 토닝과 색소 치료는 어떻게 다른가요?", href: "/skin/제네시스-색소레이저-차이" },
];

// 메인 사진 네 개와 추가 진료 네 개의 순서에 맞춘 ItemList.
// 상세 진료 안내로 직접 연결하고, 전체 글 목록은 하단과 푸터에서 안내한다.
const TREATMENT_LINKS = [
  { href: "/skin", heading: "피부·레이저", ogImage: "/images/cards/skin-spot.png" },
  { href: "/diet/program", heading: "일산감비환", ogImage: "/images/cards/diet-program.png" },
  { href: "/accident", heading: "교통사고", ogImage: "/images/cards/accident.png" },
  { href: "/pain", heading: "통증치료", ogImage: "/images/cards/pain-acute.png" },
  { href: "/herbal/insurance", heading: "보험한약", ogImage: "/herbal/insurance/opengraph-image" },
  { href: "/herbal/tonic", heading: "체질보약", ogImage: "/herbal/tonic/opengraph-image" },
  { href: "/home-visit", heading: "방문진료", ogImage: "/home-visit/opengraph-image" },
  { href: "/herbs", heading: "오늘의 한약", ogImage: "/herbal/tonic/opengraph-image" },
] as const;

// 네이버 사이트 컬렉션(카드 슬라이드) 노출용 — 화면 카드와 1:1 대응
const treatmentListNode = itemListNode(
  "/",
  "treatment-list",
  "일산한의원 진료 안내",
  TREATMENT_LINKS.map((card) => ({
    url: `${SITE_URL}${card.href}`,
    name: card.heading,
    image: `${SITE_URL}${card.ogImage}`,
  }))
);

export default async function Home() {
  const videos = await fetchLatestVideos(2);

  const graph = buildGraph({
    path: "/",
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    image: "/images/hero/doctor-seven-natural-hero.jpg",
    faq: faqEntities(FAQS),
    nodes: [
      treatmentListNode,
      itemListNode("/", "patient-readings", "진료별 환자 질문 안내", RECOMMENDED_READINGS.map(item => ({ url: `${SITE_URL}${item.href}`, name: item.title }))),
    ],
  });

  return (
    <div className="home-content">
      <JsonLd graph={graph} />
      {/* ── Hero ── */}
      <Hero />

      <section id="philosophy" className="scroll-mt-28 bg-surface">
        <div id="visit-process" className={styles.story}>
          <Image src="/images/skin/analysis-hand.webp" alt="피부 사진을 화면에 띄워 설명하는 예시" width={768} height={512} sizes="(max-width: 767px) 92vw, 578px" />
          <div>
            <h2>“여기도 다 빼야 하나요?”</h2>
            <p>거울을 볼 때마다 신경 쓰이는 한두 곳만 골라서 치료하셔도 됩니다.</p>
            <p>피부 사진을 같이 보면서 어떤 부위를 치료할지 정합니다. 당일 비용과 시술 후 며칠 동안 어떻게 관리할지도 미리 말씀드려요.</p>
            <Link href="/skin/spot">점·편평사마귀 진료 →</Link>
            <Link href="/skin/pigmentation">색소·홍조 진료 →</Link>
          </div>
        </div>
      </section>
      <section id="care-approach" className="scroll-mt-28">
        <div className={styles.story}>
          <div>
            <h2>손으로 움직임을 개선합니다</h2>
            <p>허리 통증은 줄었는데 아직 양말 신기가 힘드세요? 침과 물리치료를 받은 뒤에도 허리를 숙이기 어렵다면 원장님이 어느 동작에서 불편한지 다시 진찰합니다.</p>
            <p>추나치료가 필요하면 관절을 손으로 부드럽게 움직여 드립니다. 치료가 끝나면 처음 불편했던 동작을 다시 해 봅니다.</p>
            <Link href="/pain/chuna">추나치료 →</Link>
            <Link href="/pain/pharmacopuncture">초음파 유도하 약침 →</Link>
          </div>
          <Image src="/images/clinic/chuna-home.webp" width={768} height={512} sizes="(max-width: 767px) 92vw, 530px" alt="한의사가 옆으로 누운 환자를 지지하며 추나치료를 하는 모습" />
        </div>
        <div className="section-padding !pt-0 !pb-14">
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-6 text-primary font-semibold"><Link href="/doctor">의료진 소개 →</Link><Link href="/about">일산한의원 소개 →</Link></div>
          </SectionReveal>
        </div>
      </section>



      {/* ── FAQ ── */}
      <section id="first-visit" className="scroll-mt-24 bg-[var(--surface)]">
        <div className="section-padding !py-10 md:!py-16">
        <SectionReveal>
          <div className="mx-auto max-w-3xl text-center">
            <SectionBadge icon={<HelpCircle size={15} />} label="처음 방문하시는 분께" />
            <div className="mt-4">
              <TwoTone as="h2" lead="첫 진료는 " accent="얼마나 걸리나요?" />
            </div>
            <Link href="/pricing" className="mt-5 inline-block font-semibold text-primary underline underline-offset-4">진료비·소요 시간 보기 →</Link>
          </div>

          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {FAQS.map((faq, i) => (
              <details
                key={i}
                className="faq-item card group p-5 transition-colors open:border-primary/40"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-4 list-none">
                  <h3 className="text-base font-semibold leading-relaxed text-ink group-open:text-primary">
                    Q. {faq.q}
                  </h3>
                  <span className="shrink-0 text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-base leading-7 text-muted">
                  {faq.a}
                </p>
                <Link href={faq.href} className="mt-3 inline-block text-[15px] font-medium text-primary underline underline-offset-4">{faq.linkLabel}</Link>
              </details>
            ))}
          </div>
        </SectionReveal>
        </div>
      </section>

      {/* ── 진료별 추천 질문 ── */}
      <section id="visit-info" className="scroll-mt-24 bg-[var(--surface)]">
        <div className="section-padding !py-10 md:!py-16">
          <SectionReveal>
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <div className="text-center">
                  <SectionBadge icon={<Clock size={15} />} label="진료시간" />
                  <div className="mt-4">
                    <TwoTone as="h2" lead="진료 " accent="시간" />
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-base">
                  <li className="flex justify-between border-b border-line pb-3">
                    <span className="text-ink">월 – 금</span>
                    <span className="text-ink">{CLINIC_HOURS_WEEKDAY}</span>
                  </li>
                  <li className="flex justify-between border-b border-line pb-3">
                    <span className="text-ink">
                      {CLINIC_WEEKEND_HOLIDAY_LABEL}
                    </span>
                    <span className="text-ink">{CLINIC_HOURS_WEEKEND}</span>
                  </li>
                  <li className="flex justify-between border-b border-line pb-3">
                    <span className="text-muted">점심시간 (평일)</span>
                    <span className="text-muted">{CLINIC_HOURS_LUNCH}</span>
                  </li>
                </ul>
                <p className="mt-4 text-[0.82rem] text-primary">
                  주말·공휴일은 점심시간 없이 진료합니다
                </p>
                {/* 명절 휴진 — 「토·일·공휴일 16:00까지」만으로는 드러나지 않는다.
                    문안은 clinic.ts 가 정본이다. */}
                <p className="mt-2 text-sm text-muted">{CLINIC.closedNote}</p>
                <p className="mt-1 text-sm text-primary">{CLINIC.holidayClosedNote}</p>
                <Link href="/contact#holiday-schedule" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">설·추석 진료 날짜 보기</Link>
                <p className="mt-3 text-sm font-medium text-ink">{CLINIC.receptionNote}</p>
              </div>

              <div>
                <div className="text-center">
                  <SectionBadge icon={<MapPin size={15} />} label="오시는 길" />
                  <div className="mt-4">
                    <TwoTone as="h2" lead="이마트 풍산점 " accent="3층입니다" />
                  </div>
                </div>
                <div className="mt-8 space-y-5">
                  {/* NAP 는 lib/clinic.ts 가 정본 (네이버 플레이스 등록 정보 기준) */}
                  <div>
                    <p className="text-[0.8rem] text-primary">주소</p>
                    <p className="mt-1 text-ink">{CLINIC_ADDRESS_STREET}</p>
                    <p className="text-ink">{CLINIC.building}</p>
                  </div>
                  <div>
                    <p className="text-[0.8rem] text-primary">상담 · 예약</p>
                    <p className="mt-2 text-base text-muted">진료시간 내 의료진이 답변드립니다.</p>
                    <ConsultationActions className="mt-3 !justify-start" />
                  </div>
                  <div>
                    <p className="text-[0.8rem] text-primary">교통</p>
                    <p className="mt-1 text-[0.9rem] text-ink">
                      {CLINIC.transit}
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.8rem] text-primary">주차</p>
                    <p className="mt-1 text-[0.9rem] text-muted">
                      {CLINIC.parkingDetail}
                    </p>
                  </div>
                </div>
                <Link href="/contact" className="btn-primary mt-8 inline-block">
                  오시는 길·주차 안내 →
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
      <section id="patient-readings" className="scroll-mt-24 bg-[var(--bg)]">
        <div className="section-padding !py-10 md:!py-16">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<HelpCircle size={15} />} label="증상별 질문과 답" />
              <div className="mt-4"><TwoTone as="h2" lead="진료실에서 " accent="자주 듣는 질문" /></div>
            </div>
            <div className="mt-7 rounded-2xl bg-surface p-5"><h3 className="mb-3 text-lg font-semibold text-ink">아픈 부위로 찾기</h3><PainBodyLinks /></div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {RECOMMENDED_READINGS.map(item => <Link key={item.href} href={item.href} className="card group relative flex flex-col py-4 pl-5 pr-11 md:p-6">
                <p className="text-sm font-semibold text-primary">{item.category}</p>
                <h3 className="mt-1 text-base font-semibold leading-relaxed text-ink group-hover:text-primary">{item.title}</h3>
                <span aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-primary md:static md:mt-3 md:translate-y-0">→</span>
              </Link>)}
            </div>
            <div className="mt-8 text-center"><Link href="/blog" className="btn-ghost">질문과 글 전체 보기 →</Link></div>
          </SectionReveal>
        </div>
      </section>

      {/* ── YouTube ── */}
      <section id="clinic-videos" className="border-t border-line bg-[var(--bg)]">
        <div className="section-padding !pt-10">
        <SectionReveal>
          <div className="text-center">
            <SectionBadge icon={<PlayerPlay size={15} />} label="영상" />
            <div className="mt-4">
              <TwoTone as="h2" lead="진료실 " accent="이야기" />
            </div>
          </div>

          <div className="mx-auto mt-7 grid max-w-4xl gap-4 sm:grid-cols-2">
            {videos.map((v) => (
              <a
                key={v.id}
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border-y border-line py-4"
              >
                <div className="relative flex h-24 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                  <Image src={videoCover(v.title)} width={200} height={160} alt="" unoptimized className="absolute inset-0 h-full w-full object-cover" />
                  <span className="relative rounded-full bg-black/55 p-2 text-white"><PlayerPlay size={20} /></span>
                </div>
                <div>
                  <h3 className="text-base font-semibold leading-relaxed text-ink group-hover:text-primary">
                    {v.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 text-center"><Link href="/media" className="btn-ghost">의료진 영상 더보기 →</Link></div>
        </SectionReveal>
        </div>
      </section>


      <section className="px-5 pb-10" aria-label="개원 이후 진료 현황">
            <div className="mx-auto mt-10 max-w-5xl border-t border-line pt-8">
              <h3 className="text-center text-lg font-semibold text-ink">개원 이후 진료 현황</h3>
              <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
                {TRUST_STATS.map(stat => <div key={stat.label}>
                  <dt className="text-xs leading-relaxed text-muted sm:text-sm">{stat.label}</dt>
                  <dd className="mt-2 text-lg font-semibold text-ink sm:text-2xl">{stat.value}<span className="ml-0.5 text-xs font-medium sm:ml-1 sm:text-base">{stat.unit}</span></dd>
                </div>)}
              </dl>
              <p className="mt-5 text-center text-[12px] text-muted">{TRUST_STATS_SOURCE}</p>
            </div>
      </section>
      <VerifyClinicSection />
      <MobileConsultationBar />
    </div>
  );
}
