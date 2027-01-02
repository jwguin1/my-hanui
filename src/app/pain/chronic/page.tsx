import { postPath } from "@/lib/slug";
import ClinicPatientQuestions from "@/components/ClinicPatientQuestions";
import { clinicFaqItems } from "@/lib/clinic-patient-questions";
import MobileConsultationBar from "@/components/MobileConsultationBar";
import { ClinicPhotoGallery } from "@/components/ClinicPhoto";
import CareGuide from "@/components/CareGuide";
import { CARE_GUIDE, PAIN_CARE_FAQS } from "@/lib/care-guide";
import ConsultationActions from "@/components/ConsultationActions";
import type { Metadata } from "next";
import Link from "next/link";
import DiseaseGuideLinks from "@/components/DiseaseGuideLinks";
import SectionReveal from "@/components/SectionReveal";
import PageHeader from "@/components/ui/PageHeader";
import SectionBadge from "@/components/ui/SectionBadge";
import TwoTone from "@/components/ui/TwoTone";
import IconTile from "@/components/ui/IconTile";
import StatCard from "@/components/ui/StatCard";
import DefinitionCard from "@/components/ui/DefinitionCard";
import NumberedStep from "@/components/ui/NumberedStep";
import QARow from "@/components/ui/QARow";
import CompareTable from "@/components/ui/CompareTable";
import { PainPrices, TreatmentPriceLink } from "@/components/TreatmentPrices";
import {
  ArrowsUp,
  CircleDot,
  Decompress,
  HandFinger,
  Hands,
  HelpCircle,
  ListCheck,
  Needle,
  Scan,
  Spine,
  Stairs,
  Stethoscope,
  Walk,
  Zap,
} from "@/components/ui/icons";
import { SITE_URL } from "@/lib/categories";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import { buildGraph, faqEntities } from "@/lib/schema";
import LocalBlock from "@/components/LocalBlock";
import { LOCAL_BLOCKS, localFaqEntities } from "@/lib/local-blocks";

export const metadata: Metadata = pageMetadata({
  path: "/pain/chronic",
  title: "일산 만성 통증 진료 | 오십견·디스크·협착증",
  description:
    "고양시 일산한의원. 석회성건염·오십견·무릎관절염·디스크로 계속 아플 때 움직임과 기존 영상을 살피고, 근골격계 초음파와 침·추나·약침을 증상에 맞춰 선택합니다. 비용 전 항목 공개. 이마트 풍산점 3층.",
  routeOgImage: true,
});

/**
 * 초음파 서술의 **정본**. 사이트에서 초음파를 설명하는 문장은 여기 하나다.
 *
 * 「MRI 가 못 보는 걸 초음파가 본다」는 구도를 쓰지 않는다 —
 * 검증되지 않는 우위 주장이라 AI 가 인용에서 걸러낸다.
 * 초음파의 고유 강점은 해상도가 아니라 **움직이면서 본다는 것**이다.
 *
 * 의학적 문안이므로 원장 승인 없이 고치지 않는다.
 */
const ULTRASOUND_NOTE =
  "엑스레이나 MRI 결과와 실제 증상이 맞지 않는 경우가 있습니다. 이럴 때는 이학적 검사를 먼저 하고, 필요한 경우 초음파로 힘줄·인대처럼 움직일 때 상태가 달라지는 조직을 직접 보면서 확인합니다.";

const QUESTIONS = [
  {
    quote: "주사 맞으면 그때뿐이에요",
    answer: "어떤 주사를 어느 부위에 맞았고 효과가 며칠 갔는지부터 듣습니다. 아픈 동작을 재현해 힘줄과 관절을 살핀 뒤, 약침이 적합하면 초음파로 목표 부위와 바늘 위치를 보며 시술합니다.",
  },
  {
    quote: "MRI는 정상이라는데 계속 아파요",
    // FAQ 답변은 짧게 유지한다. 세 문장짜리 답을 여기 넣으면 AI 가 이 블록만
    // 떼어 인용할 때 맥락 없이 초음파 설명이 튀어나온다.
    // 질문에는 짧은 답, 설명이 필요하면 아래 본문(ULTRASOUND_NOTE)을 인용하게 나눈다.
    answer:
      "검사 결과와 실제 증상이 맞지 않는 경우가 있습니다. 이럴 때는 이학적 검사로 원인 부위를 다시 확인합니다.",
  },
  {
    quote: "수술해야 한다고 들었어요",
    answer: "수술을 권한 이유와 검사 영상을 함께 봅니다. 힘이 떨어지는 등 수술 시기가 중요한 소견은 지체하지 않도록 안내하고, 보존치료가 가능한 경우에는 침·운동·추나 중 어떤 치료로 시작할지 설명합니다.",
  },
  {
    quote: "추나가 뭔지 잘 모르겠어요",
    answer: "추나는 한의사가 손으로 관절과 주변 조직의 움직임을 조절하는 치료입니다. 건강보험 적용 대상자는 연 20회 한도 안에서 받으며, 일산한의원에서는 남은 횟수와 본인부담금을 시술 전에 안내합니다.",
  },
  {
    quote: "비용이 얼마나 나올지 몰라 걱정돼요",
    answer: "침·물리치료, 추나, 비급여 약침의 비용을 아래 표에서 나눠 보실 수 있습니다. 첫날에는 필요한 치료와 그날 내실 금액을 먼저 설명해 드립니다.",
  },
  {
    quote: "나이 때문이라던데요",
    answer: "사진에 보이는 퇴행 정도만으로 오늘의 통증을 설명하기는 어렵습니다. 어느 동작이 힘든지, 얼마나 걸을 수 있는지 살핀 뒤 첫 치료 목표를 정하고 다음 진료에서 같은 동작을 비교합니다.",
  },
];


const CONDITIONS: Array<{
  icon: React.ReactElement;
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
}> = [
  {
    icon: <CircleDot />,
    title: "석회성 건염",
    body: "어깨 힘줄에 석회가 쌓여 갑자기 심한 통증이 생깁니다. 초음파로 위치와 크기를 확인합니다.",
    // 「관련 연구 보기」 → /pain/20260726-post-1 링크를 뺐다.
    // 그 글은 심사 중(status: under_review)이라 목록·사이트맵에서 빠져 있다.
    // URL 자체는 200 이지만, 도달 경로가 없는 글로 안내하지 않는다.
    // 심사 후 재공개되면 이 두 줄을 되돌리면 된다.
  },
  {
    icon: <ArrowsUp />,
    title: "오십견",
    body: "어깨가 굳어 팔이 올라가지 않을 때 어느 방향으로 움직이기가 힘든지 확인합니다.",
    href: postPath("pain","오십견-수건-운동"), linkLabel: "집에서 수건으로 어깨 운동하기",
  },
  {
    icon: <Walk />,
    title: "무릎 관절염",
    body: "어느 높이에서 아픈지 확인하고, 붓기가 있다면 초음파로 관절에 물이 찼는지도 봅니다.",
    href: postPath("pain","계단-내려갈때-무릎통증"), linkLabel: "계단 내려가는 순서 보기",
  },
  {
    icon: <Spine />,
    title: "목·허리 디스크",
    body: "팔다리의 힘과 감각을 확인해요. 진찰 결과에 따라 초음파 유도 신경치료를 합니다.",
    href: postPath("pain","허리디스크-침치료-원리"), linkLabel: "초음파를 보면서 어떻게 치료하나요?",
  },
  {
    icon: <Stairs />,
    title: "척추관 협착증",
    body: "걷다가 다리가 저려 쉴 때까지 얼마나 걸리는지, 발목 힘은 어떤지 확인해요. 필요하면 초음파로 신경과 혈관을 보며 신경 주변을 치료합니다.",
    href: postPath("pain","척추관협착증-걸을때-다리저림"), linkLabel: "다리가 저릴 때 걷는 방법",
  },
  {
    icon: <HandFinger />,
    title: "손발 저림",
    body: "눌리는 지점이 목인지 팔꿈치인지 손목인지 나눠서 확인합니다.",
  },
];

const COMPARE_ROWS = [
  {
    label: "원인",
    left: "근육·근막의 일시적 긴장",
    right: "힘줄·인대·관절·신경",
  },
  { label: "확인", left: "문진과 이학검사", right: "진찰 후 필요시 초음파 검사" },
  { label: "치료", left: "침 · 물리치료 · 부항", right: "추나 · 초음파 약침" },
  { label: "경과 확인", left: "3회 치료 후 재평가", right: "주 1~2회, 5회 치료 후 재평가" },
];

const TREATMENTS = [
  {
    icon: <Hands />,
    title: "추나요법",
    body: "한의사가 손으로 관절을 부드럽게 움직이고 주변 근육을 풀어 줍니다. 건강보험 적용 대상이면 연 20회까지 가능합니다.",
  },
  {
    icon: <Scan />,
    title: "초음파 약침",
    body: "아픈 곳을 화면에서 함께 확인하고, 바늘 끝의 위치를 보면서 약침을 놓습니다.",
  },
  {
    icon: <Zap />,
    title: "체외충격파",
    body: "힘줄 통증이 오래갈 때 쓰는 치료입니다. 추나치료와 함께 받으시면 체외충격파 비용은 따로 받지 않습니다.",
  },
  {
    icon: <Decompress />,
    title: "무중력 감압치료",
    body: "목이나 허리를 천천히 당기는 치료로, 다친 경위와 신경 증상을 확인한 뒤 적합한지 판단합니다.",
  },
];

const PROCESS = [
  { title: "진찰과 검사", body: "어느 동작이 힘든지 확인하고 필요하면 초음파로 아픈 부위를 함께 봅니다." },
  {
    title: "원인 설명과 계획 안내",
    body: "무엇이 문제인지, 몇 회가 필요한지, 비용은 얼마인지 먼저 말씀드립니다.",
  },
  { title: "치료 시작", body: "근육이 뭉쳐 아프면 침과 물리치료부터, 움직임에 제한이 있으면 추나도 고려합니다." },
  { title: "5회 치료 후 재평가", body: CARE_GUIDE.chronicReview },
  {
    title: "다음 치료는 어떻게 할까요?",
    body: "일상이 편해지면 간격을 늘리거나 마무리해요. 여전히 아프다면 일산한의원에서 다시 진찰한 뒤 약침, 추나와 체외충격파, 매선 중 어떤 치료가 적합할지 설명드립니다.",
  },
];

const graph = buildGraph({
  path: "/pain/chronic",
  name: "만성 통증 추나·초음파 약침 – 일산한의원",
  description:
    "석회성건염·오십견·무릎관절염·디스크로 계속 아플 때 움직임과 기존 영상을 살피고, 근골격계 초음파와 침·추나·약침을 증상에 맞춰 선택합니다.",
  about: {
    "@type": "MedicalCondition",
    name: "만성 근골격계 통증",
    alternateName: ["석회성 건염", "오십견", "척추관 협착증"],
  },
  faq: [
    ...faqEntities(PAIN_CARE_FAQS),
    ...faqEntities(QUESTIONS.map((q) => ({ q: q.quote, a: q.answer }))),
    ...faqEntities(clinicFaqItems("/pain/chronic")),
    ...localFaqEntities("/pain/chronic"),
  ],
});

export default function ChronicPainPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <PageHeader
        badge="통증 치료"
        icon={<Stethoscope size={15} />}
        lead="치료받으면 괜찮다가"
        accent="왜 다시 아플까요?"
        description="지난번 치료를 받고 며칠 동안 편하셨나요? 통증이 다시 시작됐을 때 하던 일이나 자세를 알려주세요. 원장님이 아픈 동작을 직접 확인하고 치료 방법을 다시 상의합니다."
        stacked
      />
      <TreatmentPriceLink />
      <CareGuide />
      <ClinicPhotoGallery photos={["ultrasound", "chuna"]} title="초음파 유도 약침과 추나치료" id="treatment-photos" />

      {/* ── 정의 + 지표 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl">
              <DefinitionCard
                title="다시 진찰할 때 무엇을 보나요?"
                body="처음 아팠을 때와 지금을 비교합니다. 예를 들어 어깨가 아프다면 팔을 올릴 때 아픈지, 밤에 옆으로 누울 때 아픈지 여쭤봅니다. 필요하면 초음파로 힘줄과 주변 조직을 확인합니다."
              />

              <div className="mt-8 text-center text-[15px] leading-relaxed text-muted">
                <p>치료 직후에는 편하다가 다시 아프다면, 며칠 만에 통증이 돌아오는지도 알려주세요.</p>
              </div>

              {/* 초음파 서술의 정본. FAQ 에는 짧은 답만 두고 설명은 여기 한 곳에 모은다 —
                  AI 가 질문에는 짧은 답을, 설명이 필요할 때는 이 문단을 인용하게 나눈 것이다. */}
              <p className="mt-8 text-[15px] leading-[1.9] text-muted">
                {ULTRASOUND_NOTE}
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
              <StatCard value="초음파" label="원인 확인" />
              <StatCard value="연 20" unit="회" label="추나 건강보험 적용" />
              <StatCard value="RMSK" label="근골격 초음파 자격" />
            </div>
          </SectionReveal>
        </div>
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
                <TwoTone as="h2" lead="이런 말씀을 " accent="많이 하십니다" />
              </div>
              <p className="mt-4 text-[14px] text-muted">
                통증이 오래갈 때 자주 묻는 질문
              </p>
            </div>

            <div className="mx-auto mt-14 flex max-w-4xl flex-col gap-2.5">
              {QUESTIONS.map((q) => (
                <QARow key={q.quote} quote={q.quote} answer={q.answer} />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── 주요 질환 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<Spine size={15} />} label="주요 질환" />
              <div className="mt-4">
                <TwoTone as="h2" lead="이런 " accent="경우입니다" />
              </div>
              <p className="mt-4 text-[14px] text-muted">
                어떤 동작이 불편하세요?
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CONDITIONS.map((c) => (
                <div key={c.title} className="card flex flex-col p-6">
                  <IconTile icon={c.icon} />
                  <h3 className="mt-4 text-[16px] font-semibold text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-[1.8] text-muted">
                    {c.body}
                  </p>
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="mt-4 inline-flex text-[13px] font-medium text-primary transition-colors duration-200 hover:text-tan"
                    >
                      {c.linkLabel} &rarr;
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── 치료 기준 ── */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<ListCheck size={15} />} label="치료 기준" />
              <div className="mt-4">
                <TwoTone as="h2" lead="지난번 치료 뒤에는 " accent="얼마나 괜찮으셨어요?" />
              </div>
            </div>

            <div className="mx-auto mt-14 max-w-3xl">
              <CompareTable rows={COMPARE_ROWS} />

              <blockquote className="mt-8 border-l-[3px] border-primary bg-surface p-5 text-[15px] leading-[1.8] text-ink">
                같은 치료를 받아도 나아지지 않는다면 처음 불편했던 동작부터 다시 확인합니다.
              </blockquote>

              <div className="mt-6 text-center">
                <Link
                  href="/pain/acute"
                  className="text-[14px] font-medium text-primary transition-colors duration-200 hover:text-tan"
                >
                  급성 통증 치료 보기 &rarr;
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ── 치료 방법 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<Needle size={15} />} label="치료 방법" />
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

      <ClinicPatientQuestions path="/pain/chronic" />
      <PainPrices />

      {/* ── 치료 과정 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<ListCheck size={15} />} label="치료 과정" />
              <div className="mt-4">
                <TwoTone as="h2" lead="첫 방문부터 " accent="치료를 마칠 때까지" />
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

      <LocalBlock {...LOCAL_BLOCKS["/pain/chronic"]} />

      {/* ── CTA ── */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
              <Link
                href="https://research.ilsanhan.com/category/pain"
                className="text-[14px] font-medium text-primary transition-colors duration-200 hover:text-tan"
              >
                통증 관련 연구 보기 &rarr;
              </Link>
              <Link
                href="/accident"
                className="text-[14px] font-medium text-primary transition-colors duration-200 hover:text-tan"
              >
                교통사고로 오셨나요? &rarr;
              </Link>
            </div>
            <p className="mb-5 text-center text-base leading-7 text-muted">아픈 부위와 언제부터 불편했는지 남겨주세요. 진료시간과 준비할 내용을 안내해 드립니다.</p>
            <ConsultationActions kakaoLabel="통증 진료 상담 문의" className="mx-auto max-w-3xl" />
            <p className="mt-6 text-center text-sm text-primary"><Link href="/home-visit" className="underline underline-offset-4">거동이 불편해 내원이 어려우신가요? 방문진료 안내 →</Link></p>
          </SectionReveal>
        </div>
      </section>

    <section className="mx-auto max-w-5xl px-6 py-8">
      <h2 className="text-xl font-semibold text-ink">침·약침·봉침, 내 상태에 맞춰 상담합니다</h2>
      <p className="mt-3 leading-8 text-muted">일산한의원에서는 통증 부위와 진찰 소견, 복용 약을 확인해 치료를 정합니다. 봉침은 벌독 알레르기와 과거 반응을 먼저 확인하고 적합성과 주의사항을 설명합니다.</p>
      <Link href="/blog/일산-침치료-봉침-약침" className="mt-3 inline-block text-primary underline underline-offset-4">침·약침·봉침의 차이와 진료 전 준비 읽기 →</Link>
    </section>
    <DiseaseGuideLinks group="통증·재활" />
      <MobileConsultationBar label="통증 진료 문의" />
    </>
  );
}
