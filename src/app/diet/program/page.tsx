import ClinicPatientQuestions from "@/components/ClinicPatientQuestions";
import { clinicFaqItems } from "@/lib/clinic-patient-questions";
import PatientJourney from "@/components/PatientJourney";
import PatientQuestions from "@/components/PatientQuestions";
import SectionJumpNav from "@/components/SectionJumpNav";
import MobileConsultationBar from "@/components/MobileConsultationBar";
import { DIET_JOURNEY } from "@/lib/patient-journeys";
import { DIET_PRICES, won } from "@/lib/pricing";
import { DIET_COST_ANSWER } from "@/lib/diet-questions";
import DietVisitNotice from "@/components/DietVisitNotice";
import DietQuestionGuide from "@/components/DietQuestionGuide";
import ConsultationActions from "@/components/ConsultationActions";
import type { Metadata } from "next";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import Image from "next/image";
import SectionBadge from "@/components/ui/SectionBadge";
import TwoTone from "@/components/ui/TwoTone";
import DefinitionCard from "@/components/ui/DefinitionCard";
import {
  AlertTriangle,
  HelpCircle,
} from "@/components/ui/icons";
import { SITE_URL } from "@/lib/categories";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import { buildGraph, faqEntities } from "@/lib/schema";
import LocalBlock from "@/components/LocalBlock";
import { LOCAL_BLOCKS, localFaqEntities } from "@/lib/local-blocks";

export const metadata: Metadata = pageMetadata({
  path: "/diet/program",
  title: "일산감비환 가격·상담 | 다이어트 한약",
  ogTitle: "일산감비환 가격·상담 | 일산한의원 다이어트",
  description:
    `감비환 가격과 처방을 알아보신다면 일산감비환을 확인하세요. 1상자 ${DIET_PRICES.sachets}포, 노랑 ${won(DIET_PRICES.yellow)}·핑크 ${won(DIET_PRICES.pink)}. 일산한의원 다이어트 상담과 복용 안내, 첫 상담 약 ${DIET_PRICES.consultationMinutes}분.`,
  routeOgImage: true,
});

const QUESTIONS = [
  { quote: "일산감비환 가격과 한 상자 복용 기간은 어떻게 되나요?", answer: DIET_COST_ANSWER },
  { quote: "어떤 약이 맞는지 모르겠는데 상담받아도 되나요?", answer: "네. 체중 변화와 식사·수면, 복용 중인 약부터 말씀해 주세요. 의료진이 건강 상태를 살펴 감비환이 필요한지 판단하고 처방과 복용량을 설명합니다. 식사 조정만으로 충분한 경우에는 그 방법부터 안내합니다." },
  { quote: "식단을 조절하는데 체중이 그대로예요", answer: "최근 식사량과 식사 시간, 수면, 복용 상황을 함께 확인합니다. 체중 변화가 더딘 이유를 살핀 뒤 생활 관리나 처방을 조정하고, 필요한 경우 대사 상태를 확인하는 검사를 안내합니다." },
  { quote: "복용 후 두근거리거나 잠이 안 오면 어떻게 하나요?", answer: "불편한 증상은 참지 말고 의료진에게 알려주세요. 증상이 시작된 시점과 복용량, 함께 드신 약이나 커피를 확인해 복용을 계속할지, 용량을 바꾸거나 중단할지 안내합니다. 흉통·호흡곤란·실신이 동반되면 답변을 기다리지 말고 바로 119에 연락하세요." },
  { quote: "감량한 뒤에는 어떻게 관리하나요?", answer: "최근 체중과 식사량을 보고 약을 줄이거나 마칠 시점을 정합니다. 약을 줄인 뒤 유독 배고픈 시간이 생기면 말씀해 주세요." },
  { quote: "운동을 많이 못 하는데 상담받아도 되나요?", answer: "네. 평소 얼마나 걸으시는지, 하루에 몇 끼를 드시는지 말씀해 주세요. 지금 생활에서 바꿀 수 있는 것부터 정해 봅니다." },
];


const graph = buildGraph({
  path: "/diet/program",
  name: "일산감비환 가격·상담 | 일산한의원 다이어트",
  description:
    "일산한의원의 일산감비환 가격·복용·다이어트 상담 안내. 감비환 복용량은 진료를 통해 정합니다.",
  about: { "@type": "MedicalCondition", name: "비만" },
  faq: [
    ...faqEntities(QUESTIONS.map((q) => ({ q: q.quote, a: q.answer }))),
    ...faqEntities(clinicFaqItems("/diet/program")),
    ...localFaqEntities("/diet/program"),
  ],
});

export default function DietProgramPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <header id="prices" className="mx-auto grid max-w-5xl scroll-mt-32 items-center gap-6 px-5 py-8 md:grid-cols-2 md:gap-12 md:py-14">
        <div>
          <Link href="/" className="text-sm font-semibold text-primary">일산한의원　/　다이어트</Link>
          <h1 className="mt-3 font-serif text-3xl font-semibold leading-snug text-ink sm:text-4xl">감비환 한 상자, 얼마예요?</h1>
          <p className="mt-4 text-lg font-semibold">일산감비환 · 한 상자 {DIET_PRICES.sachets}포</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-center">
            {[["핑크", DIET_PRICES.pink, "bg-[#fae9e5]"],["노랑", DIET_PRICES.yellow, "bg-[#fbefc9]"]].map(([name, price, color]) =>
              <div key={name} className={`rounded-lg py-4 ${color}`}><dt>{name}</dt><dd className="mt-1 text-2xl font-bold">{won(Number(price))}</dd></div>)}
          </dl>
          <p className="mt-4 leading-7">하루 한 포면 {DIET_PRICES.sachets}일, 두 포면 {DIET_PRICES.sachets / 2}일 분량입니다. 원장님이 진찰한 뒤 하루에 몇 포씩 드실지 정합니다.</p>
          <p className="mt-4 font-semibold text-primary">처방을 받으려면 한의원에 직접 오셔야 합니다.</p>
          <p className="mt-1 leading-7 text-muted">첫 상담은 약 {DIET_PRICES.consultationMinutes}분 걸립니다. 접수와 검사 시간은 별도입니다.</p>
          <Link href="/diet/다이어트한약-기간과-비용" className="mt-3 inline-block py-2 font-semibold text-primary">복용 기간과 비용 자세히 보기 →</Link>
        </div>
        <figure><Image src="/visit-media/gambi.webp" alt="핑크와 노랑 일산감비환 한 상자와 낱개 포장" width={678} height={566} unoptimized loading="eager" className="mx-auto w-full max-w-md rounded-xl" /><figcaption className="mt-3 text-center text-sm text-muted">왼쪽은 핑크, 오른쪽은 노랑입니다.</figcaption></figure>
      </header>
      <SectionJumpNav label="일산감비환 안내 목차" items={[["prices", "가격·복용 기간"], ["diet-visit", "상담·처방 과정"], ["diet-faq", "복용 질문"], ["patient-faq", "증상별 질문"], ["diet-safety", "복용 중 주의사항"]]} />
      <details className="mx-auto max-w-4xl px-5 py-4"><summary className="cursor-pointer py-2 text-sm font-medium text-primary">비대면 진료 종료 공지 보기</summary><DietVisitNotice /></details>
      <PatientJourney id="diet-visit" title="감비환을 처음 드신다면" intro="평소 드시는 약이 있다면 약 이름이나 약 봉투 사진을 보여주세요." steps={DIET_JOURNEY} />

      {/* ── 정의 + 지표 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl">
              <DefinitionCard
                title="일산감비환은 어떤 다이어트 한약인가요?"
                body="식욕과 대사에 관여하는 약재 위주로 구성을 단순화한 처방입니다. 부가 약재를 줄여 복용 부담과 비용을 낮췄고, 식단을 지속할 수 있도록 돕는 데 초점을 맞췄습니다. 복용량은 진행 상황에 따라 진료를 통해 조절합니다."
              />

              <div className="mt-8 text-center text-[15px] leading-relaxed text-muted">
                <p>다음 진료 때는 하루에 몇 포를 언제 드셨는지 말씀해 주세요.</p>
              </div>
            </div>

            </SectionReveal>
        </div>
      </section>

      {/* ── 환자분들의 질문 ── */}
      <section id="diet-faq" className="scroll-mt-28 bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge
                icon={<HelpCircle size={15} />}
                label="환자분들의 질문"
              />
              <div className="mt-4">
                <TwoTone as="h2" lead="처방과 복용에 관해 " accent="자주 묻는 질문" />
              </div>
            </div>

            <PatientQuestions items={QUESTIONS} />
          </SectionReveal>
        </div>
      </section>

      <ClinicPatientQuestions path="/diet/program" />
      {/* ── 복용 중 확인 (안전 안내 — 삭제 금지) ── */}
      <section id="diet-safety" className="scroll-mt-28 bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge
                icon={<AlertTriangle size={15} />}
                label="복용 중 확인"
              />
              <div className="mt-4">
                <TwoTone
                  as="h2"
                  lead="이런 증상이 있으면 "
                  accent="바로 알려주세요"
                />
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <DefinitionCard
                title="진료 전에 알려주실 내용"
                body="복용 중 가슴 두근거림, 불면, 손 떨림, 심한 갈증이 있으면 즉시 알려주세요. 용량을 조절하거나 처방을 변경합니다. 고혈압, 심장질환, 갑상선 질환이 있으시거나 복용 중인 약이 있으면 진료 시 반드시 말씀해주세요."
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      <details className="mx-auto max-w-4xl border-y border-line px-5 py-5"><summary className="cursor-pointer py-2 font-semibold text-primary">감비환 복용법과 다이어트 관련 글 더 보기</summary><DietQuestionGuide /></details>
      <LocalBlock {...LOCAL_BLOCKS["/diet/program"]} />

      {/* ── CTA ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-[22px] font-semibold text-ink">
                일산감비환 상담과 예약
              </h2>
              <p className="mt-3 text-[15px] text-muted">
                희망 날짜와 시간을 카카오톡으로 알려주시면 진료 가능한 시간을 안내해 드립니다.
              </p>

              <div className="mt-6">
                <Link
                  href="/diet"
                  className="text-[14px] font-medium text-primary transition-colors duration-200 hover:text-tan"
                >
                  일산감비환 질문과 답 더 보기 &rarr;
                </Link>
              </div>

              <ConsultationActions kakaoLabel="일산감비환 상담 문의" className="mt-8" />
              <p className="mt-5"><a href="https://diet.ilsanhan.com" target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline underline-offset-4">노랑과 핑크의 차이 · 성분과 복용법 →</a></p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <MobileConsultationBar label="일산감비환 상담 문의" />
    </>
  );
}
