import ClinicPatientQuestions from "@/components/ClinicPatientQuestions";
import { clinicFaqItems } from "@/lib/clinic-patient-questions";
import ConsultationActions from "@/components/ConsultationActions";
import type { Metadata } from "next";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import VisitOpening from "@/components/VisitOpening";
import SectionBadge from "@/components/ui/SectionBadge";
import TwoTone from "@/components/ui/TwoTone";
import IconTile from "@/components/ui/IconTile";
import StatCard from "@/components/ui/StatCard";
import DefinitionCard from "@/components/ui/DefinitionCard";
import NumberedStep from "@/components/ui/NumberedStep";
import QARow from "@/components/ui/QARow";
import {
  AlertTriangle,
  ArrowsMove,
  HandFinger,
  Hands,
  HeadCircuit,
  HelpCircle,
  Herb,
  ListCheck,
  Moon,
  Needle,
  Spine,
  Zap,
} from "@/components/ui/icons";
import { CLINIC } from "@/lib/clinic";
import { SITE_URL } from "@/lib/categories";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import { buildGraph, faqEntities } from "@/lib/schema";
import LocalBlock from "@/components/LocalBlock";
import { LOCAL_BLOCKS, localFaqEntities } from "@/lib/local-blocks";
import { postPath } from "@/lib/slug";

export const metadata: Metadata = pageMetadata({
  path: "/accident",
  title: "일산 교통사고 한의원 | 자동차보험 추나·물리치료",
  description:
    "교통사고 뒤 목·허리가 아플 때 일산한의원에서 받는 진찰과 침·추나 치료, 자동차보험 접수에 필요한 정보와 진료시간을 안내합니다.",
  routeOgImage: true,
});

const insuranceNote = "지급보증 범위는 저희가 보험사에 확인하고 청구합니다. 직접 부담하실 비용이 있으면 치료 전에 말씀드립니다.";

/**
 * 교통사고 질문형 글 — `/pain` 아래 「교통사고」 그룹.
 *
 * 교통사고 후유증은 결국 목·허리 통증이라 통증 글과 같은 컬렉션에 둔다.
 * 이 페이지는 진료 안내이고, 개별 질문에 답하는 것은 글의 몫이다.
 *
 * 2026-08-21 본문 4편 발행으로 연결. 글 → 이 페이지 역링크는 각 글의
 * 「교통사고 진료 안내」 블록이 담당한다 (양방향 누락은 검증기가 잡는다).
 */
const RELATED_POSTS: Array<{ slug: string; title: string }> = [
  {
    slug: "교통사고-다음날-목통증",
    title: "사고 당일엔 괜찮았는데 다음날부터 목이 아파요",
  },
  {
    slug: "교통사고-엑스레이-정상",
    title: "엑스레이는 정상이라는데 계속 아픕니다",
  },
  {
    slug: "교통사고-병원-한의원-병행",
    title: "정형외과 다니는데 한의원도 같이 다녀도 되나요?",
  },
  {
    slug: "교통사고-합의-시점",
    title: "보험사에서 합의하자는데, 아직 아픈데 해도 되나요?",
  },
];

const QUESTIONS = [
  {
    quote: "보험사에 뭐라고 해야 하나요?",
    answer: "보험사에 “한의원에서 진료받으려고 합니다. 대인 접수번호를 알려주세요”라고 말씀하시면 됩니다. 접수번호를 받으시면 한의원 데스크에 보험사 이름과 함께 알려주세요.",
  },
  {
    quote: "치료비가 얼마나 나오나요?",
    answer: "보험사가 지급보증한 범위의 사고 관련 치료비는 일산한의원이 보험사에 청구합니다. 보증 범위 밖의 치료는 비용을 먼저 설명드립니다.",
  },
  {
    quote: "엑스레이는 정상인데 왜 목을 돌리면 아픈가요?",
    answer: "뼈에 이상이 없어도 목 주변 근육과 인대가 다쳐 움직일 때 아플 수 있습니다. 목의 움직임과 팔의 감각·근력을 살피고, 아픈 부위에 따라 초음파로 힘줄 등 관찰 가능한 조직을 봅니다.",
  },
  {
    quote: "지금은 안 아픈데 가도 되나요?",
    answer: "사고 당시에는 괜찮다가 몇 시간 뒤 목이 뻣뻣해지기도 합니다. 불편이 시작된 시각과 아픈 동작을 알려주세요.",
  },
  {
    quote: "사고 후 이미 치료를 받았다면 무엇을 알려드릴까요?",
    answer: "어떤 치료를 받으셨는지, 지금 드시는 약은 무엇인지 알려주세요. 검사 결과가 있으면 가져오셔도 됩니다. 보험사에서 부담하는 범위는 저희가 확인합니다.",
  },
  {
    quote: "회사 때문에 시간이 안 돼요",
    answer: `평일에는 저녁 7시 30분까지 접수하면 됩니다. 토·일·공휴일 접수는 오후 3시 30분까지입니다. ${CLINIC.closedNote} ${CLINIC.holidayClosedNote}`,
  },
];

const SYMPTOMS = [
  {
    icon: <ArrowsMove />,
    title: "목 뻣뻣함",
    body: "고개를 돌리거나 뒤로 젖힐 때 당기고 아픕니다.",
  },
  {
    icon: <Spine />,
    title: "허리 통증",
    body: "앉았다 일어설 때, 오래 앉아 있을 때 심해집니다.",
  },
  {
    icon: <HeadCircuit />,
    title: "두통·어지럼",
    body: "사고 후 머리가 무겁고 어지러운 경우가 있습니다.",
  },
  {
    icon: <HandFinger />,
    title: "손발 저림",
    body: "팔이나 다리로 저린 느낌이 뻗칠 수 있습니다.",
  },
  {
    icon: <Moon />,
    title: "잠이 안 옴",
    body: "통증과 긴장으로 잠들기 어려운 경우가 있습니다.",
  },
];

const REASONS = [
  {
    no: "01",
    title: "고개를 돌릴 때 아프다면",
    body: "원장님이 고개를 돌리거나 허리를 숙일 때 아픈 지점을 확인하고 추나가 필요한지 설명합니다.",
  },
  {
    no: "02",
    title: "물리치료실이 따로 있습니다",
    body: "침치료를 마친 뒤 물리치료실에서 추가로 치료받을 수 있습니다.",
  },
  {
    no: "03",
    title: "초음파로 확인합니다",
    body: "필요한 경우 원내 초음파로 힘줄과 근육을 살피고 환자분과 화면을 함께 봅니다.",
  },
  {
    no: "04",
    title: "한약 비용을 먼저 확인합니다",
    body: "한약이 필요한 경우 처방 전에 보험 적용 범위를 확인합니다.",
  },
  {
    no: "05",
    title: "차 없이 오실 수 있습니다",
    body: "경의중앙선 풍산역 2번 출구 도보 1분. 이마트 주차장 무료주차 3시간도 이용하실 수 있습니다.",
  },
  {
    no: "06",
    title: "원장님마다 진료일이 다릅니다",
    body: "지난번에 진료받은 원장님을 다시 뵙고 싶으시면 요일별 시간표를 확인해 주세요.",
  },
];

const TREATMENTS = [
  {
    icon: <Hands />,
    title: "추나요법",
    body: "진찰 후 목과 허리를 움직일 수 있는 범위에 맞춰 치료 강도를 정합니다.",
  },
  {
    icon: <Zap />,
    title: "물리치료",
    body: "아픈 부위에 전극을 붙이고 불편하지 않도록 강도를 조절합니다.",
  },
  {
    icon: <Needle />,
    title: "침·약침",
    body: "불편한 부위를 진찰한 뒤 침치료로 시작할지, 초음파 유도하 약침이 필요한지 안내합니다.",
  },
  {
    icon: <Herb />,
    title: "한약 처방",
    body: "수면과 통증의 변화, 복용 중인 약을 확인하고 처방 여부를 정합니다.",
  },
];

const PROCESS = [
  {
    title: "보험사 접수",
    body: "가입한 보험사 또는 상대측 보험사에 사고를 접수하고 접수번호를 받으시면 됩니다.",
  },
  {
    title: "내원",
    body: "보험사에서 받은 대인 접수번호와 신분증을 가져오세요. 번호를 아직 받지 못했다면 방문 전 접수 방법을 문의해 주세요.",
  },
  {
    title: "진료와 확인",
    body: "어디를 어떻게 다치셨는지 확인하고, 필요하면 초음파로 손상 부위를 봅니다.",
  },
  {
    title: "치료 시작",
    body: "통증과 일상 동작의 변화를 확인하고 다음 진료 시점을 함께 정합니다.",
  },
];

const graph = buildGraph({
  path: "/accident",
  name: "교통사고 후유증 치료 – 일산한의원",
  description:
    "대인 사고 접수번호와 신분증을 준비해 주세요. 원장님이 직접 진찰하고 지급보증 범위와 별도 비용을 치료 전에 안내합니다.",
  about: {
    "@type": "MedicalCondition",
    name: "교통사고 후유증",
    alternateName: ["경추 염좌", "요추 염좌"],
  },
  faq: [
    ...faqEntities(QUESTIONS.map((q) => ({ q: q.quote, a: q.answer }))),
    ...faqEntities(clinicFaqItems("/accident")),
    ...localFaqEntities("/accident"),
  ],
});

export default function AccidentPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <VisitOpening type="accident">
        <p className="mb-6 border-l-4 border-amber-600 bg-amber-50 px-4 py-3 text-amber-950">
          사고 후 의식을 잃었거나 심한 두통, 구토, 시야 이상, 갑작스러운 팔다리 힘 빠짐, 걷기 어려움 중 하나라도 있으면 <strong>바로 119에 연락하세요.</strong>
        </p>
        <div id="arrival" className="scroll-mt-32 divide-y divide-line border-y border-line">
          <div className="pb-4 pt-5">
            <h2 className="font-serif text-xl font-bold">접수번호를 받으셨나요?</h2>
            <p className="mt-2">신분증을 챙겨 오세요. 접수대에 보험사 이름과 대인 사고 접수번호를 알려주세요.</p>
          </div>
          <div className="py-4">
            <h2 className="font-serif text-xl font-bold">아직 대인 접수번호가 없으세요?</h2>
            <p className="mt-2">보험사에 이렇게 말씀해 주세요.</p>
            <blockquote className="mt-2 rounded-lg bg-surface p-4 font-semibold leading-7 text-primary">“한의원에서 진료받으려고 합니다. 대인 접수번호를 알려주세요.”</blockquote>
            <a href={CLINIC.telHref}>접수 방법 전화 문의 →</a>
          </div>
        </div>
        <p className="mt-3">{insuranceNote}</p>
      </VisitOpening>

      <section id="accident-hours" aria-label="교통사고 진료와 접수 시간" className="mx-auto max-w-4xl px-5 pb-12 text-base leading-7 text-ink">

        <p className="mt-3">사고 직후에는 괜찮다가 다음 날부터 목이나 허리가 아프기도 합니다. 원장님이 사고 당시 상황을 듣고 움직임과 감각, 근력을 직접 진찰한 뒤 필요한 검사와 치료를 설명합니다.</p>
        <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard value={CLINIC.receptionClose.weekday} label="평일 접수 마감" />
          <StatCard value={CLINIC.receptionClose.weekendAndHoliday} label="토·일·공휴일 접수 마감" />
          <div className="col-span-2 sm:col-span-1"><StatCard value="도보 1" unit="분" label="풍산역 2번 출구" /></div>
        </div>
        <div className="mb-4 flex flex-wrap justify-center gap-x-6 font-semibold text-primary">
          <Link className="py-2 underline underline-offset-4" href="/contact#visit-date">오늘 진료·휴진일 확인</Link>
          <Link className="py-2 underline underline-offset-4" href="/doctor#weekly-schedule">의료진 시간표</Link>
        </div>
        <ConsultationActions directions />
      </section>

      {/* ── 환자분들의 질문 ── */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge
                icon={<HelpCircle size={15} />}
                label="환자분들의 질문"
              />
              <div className="mt-4">
                <TwoTone as="h2" lead="보험 접수와 진료, " accent="자주 묻는 질문" />
              </div>
            </div>

            <div className="mx-auto mt-14 flex max-w-4xl flex-col gap-2.5">
              {QUESTIONS.map((q) => (
                <QARow key={q.quote} quote={q.quote} answer={q.answer} />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── 증상 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<AlertTriangle size={15} />} label="증상" />
              <div className="mt-4">
                <TwoTone as="h2" lead="이런 증상이 " accent="나타납니다" />
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SYMPTOMS.map((s) => (
                <div key={s.title} className="card p-6">
                  <IconTile icon={s.icon} />
                  <h3 className="mt-4 text-[16px] font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── 치료 방식 ── */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<ListCheck size={15} />} label="치료 방식" />
              <div className="mt-4">
                <TwoTone
                  as="h2"
                  lead="사고 후 진료와 "
                  accent="방문 안내"
                />
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {REASONS.map((r) => (
                <div key={r.no} className="card p-6">
                  <p className="text-[13px] text-tan-soft">{r.no}</p>
                  <h3 className="mt-2 text-[16px] font-medium text-ink">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                    {r.body}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── 치료 내용 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<Needle size={15} />} label="치료 내용" />
              <div className="mt-4">
                <TwoTone as="h2" lead="어떻게 " accent="치료하나요?" />
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-2">
              {TREATMENTS.map((t) => (
                <div key={t.title} className="card p-6">
                  <IconTile icon={t.icon} />
                  <h3 className="mt-4 text-[16px] font-semibold text-ink">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.8] text-muted">
                    {t.body}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <nav aria-label="교통사고 관련 치료" className="flex flex-wrap justify-center gap-x-6 px-5 pb-8 font-semibold text-primary">
        <Link className="py-3 hover:underline" href="/pain/chuna">추나치료 과정 →</Link>
        <Link className="py-3 hover:underline" href="/pain/pharmacopuncture">초음파 유도하 약침치료 과정 →</Link>
      </nav>

      {/* ── 접수 안내 ── */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<ListCheck size={15} />} label="접수 안내" />
              <div className="mt-4">
                <TwoTone as="h2" lead="사고 접수부터 " accent="첫 진료까지" />
              </div>
            </div>

            <ol className="mx-auto mt-14 max-w-2xl">
              {PROCESS.map((p, i) => (
                <NumberedStep
                  key={p.title}
                  index={i + 1}
                  title={p.title}
                  body={p.body}
                  last={i === PROCESS.length - 1}
                />
              ))}
            </ol>
          </SectionReveal>
        </div>
      </section>

      {/* ── 확인해주세요 (안전 안내 — 삭제 금지) ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge
                icon={<AlertTriangle size={15} />}
                label="확인해주세요"
              />
              <div className="mt-4">
                <TwoTone as="h2" lead="이런 경우 " accent="먼저 말씀해주세요" />
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <DefinitionCard
                title="내원 전 확인해주세요"
                body="임신 중이거나 복용 중인 약이 있다면 진찰 전에 알려주세요. 이전 검사 결과가 있다면 함께 살펴봅니다. 원장님이 통증의 위치와 움직임을 직접 확인하고 추가 검사가 필요하면 이유를 설명해 드립니다."
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 교통사고 질문형 글. 앵커는 글 제목 그대로 — 「자세히 보기」 금지.
          빈 배열이면 섹션 자체를 렌더링하지 않는다. */}
      {RELATED_POSTS.length > 0 && (
        <section className="bg-[var(--bg)]">
          <div className="section-padding">
            <SectionReveal>
              <div className="mx-auto max-w-3xl">
                <SectionBadge icon={<HelpCircle size={15} />} label="자주 묻는 것" />
                <h2 className="font-serif mt-3 text-[1.15rem] font-semibold leading-snug text-ink">
                  교통사고 치료, 이런 걸 물어보십니다
                </h2>
                <ul className="mt-6 space-y-2.5">
                  {RELATED_POSTS.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={postPath("pain", p.slug)}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5 transition-colors duration-200 hover:bg-surface"
                      >
                        <span className="min-w-0 text-[0.95rem] leading-snug text-ink transition-colors duration-200 group-hover:text-primary">
                          {p.title}
                        </span>
                        <span aria-hidden="true" className="shrink-0 text-primary">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          </div>
        </section>
      )}

      <ClinicPatientQuestions path="/accident" />
      <LocalBlock {...LOCAL_BLOCKS["/accident"]} />

      {/* ── CTA ── */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <ConsultationActions className="mx-auto max-w-3xl" />
          </SectionReveal>
        </div>
      </section>

    </>
  );
}
