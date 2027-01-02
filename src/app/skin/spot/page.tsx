import ClinicPatientQuestions from "@/components/ClinicPatientQuestions";
import { clinicFaqItems } from "@/lib/clinic-patient-questions";
import Image from "next/image";
import { SpotRemovalPrices } from "@/components/SkinAreaPrices";
import { SkinTreatmentHeader } from "@/components/SkinTreatmentLayout";
import PatientJourney from "@/components/PatientJourney";
import PatientQuestions from "@/components/PatientQuestions";
import SectionJumpNav from "@/components/SectionJumpNav";
import MobileConsultationBar from "@/components/MobileConsultationBar";
import { SKIN_JOURNEY, SPOT_RETOUCH } from "@/lib/patient-journeys";
import ConsultationActions from "@/components/ConsultationActions";
import SpotQuestionGuide from "@/components/SpotQuestionGuide";
import type { Metadata } from "next";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import SectionBadge from "@/components/ui/SectionBadge";
import TwoTone from "@/components/ui/TwoTone";
import IconTile from "@/components/ui/IconTile";
import DefinitionCard from "@/components/ui/DefinitionCard";
import NumberedStep from "@/components/ui/NumberedStep";
import {
  AlertTriangle,
  CircleDot,
  Grain,
  HelpCircle,
  ListCheck,
  Point,
} from "@/components/ui/icons";
import { SITE_URL } from "@/lib/categories";
import { pageMetadata } from "@/lib/page-metadata";
import JsonLd from "@/components/JsonLd";
import { buildGraph, faqEntities } from "@/lib/schema";
import LocalBlock from "@/components/LocalBlock";
import { LOCAL_BLOCKS, localFaqEntities } from "@/lib/local-blocks";
import { postPath } from "@/lib/slug";
import { FLAT_WART_FACE_PRICES, EXTRA_REMOVAL_TARGETS, EXTRA_REMOVAL_SUMMARY, FLAT_WART_FACE_SUMMARY, FLAT_WART_PACKAGE_SUMMARY, FLAT_WART_PACKAGE_NOTE, FLAT_WART_EXCLUSION, FLAT_WART_NECK_SCOPE, GENESIS_TONING, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, SPOT_LASER_FEE_NOTE, TONING_SESSION, painWon } from "@/lib/pricing";

const laserDescription = "일산한의원은 점·편평사마귀 등 잡티 제거에 샤인필 어븀야그와 유펄스 CO₂를 사용합니다. 병변의 종류와 깊이, 피부 상태에 맞춰 레이저를 안내합니다.";

export const metadata: Metadata = pageMetadata({
  path: "/skin/spot",
  title: "일산 점제거·점빼기 | 편평사마귀 제거·가격",
  description:
    `${laserDescription} 편평사마귀 1회 기준 ${FLAT_WART_PACKAGE_SUMMARY}입니다. ${SPOT_LASER_FEE_NOTE}`,
  routeOgImage: true,
});

const QUESTIONS = [
  { quote: "어븀야그 레이저로 시술받을 수 있나요?", answer: "네. 샤인필 어븀야그와 유펄스 CO₂를 모두 사용합니다. 어븀야그를 원하시면 진료 때 말씀해 주세요. 병변과 피부 상태를 확인한 뒤 시술할 수 있는지 안내합니다." },
  { quote: "어븀야그로 시술하면 추가 비용이 발생하나요?", answer: `${SPOT_LASER_FEE_NOTE} 시술 부위·개수와 돌출 병변에 따른 기존 비용 기준은 그대로 적용합니다.` },
  { quote: "어븀야그가 덜 아픈가요?", answer: "어븀야그는 주변 조직에 남는 열이 상대적으로 적어 얕은 병변을 제거할 때 고려할 수 있습니다. 통증과 회복 기간은 시술 깊이·범위와 피부 상태에 따라 달라집니다." },
  { quote: "모든 잡티를 어븀야그로 제거할 수 있나요?", answer: "일산한의원에서는 편평사마귀, 얕은 점, 표피에 국한된 검버섯과 돌출성 병변에 사용합니다. 깊은 점·돌출점이나 두꺼운 검버섯은 진찰 후 CO₂ 등 적합한 방법을 안내합니다." },
  { quote: "점인지 편평사마귀인지 모르겠어요", answer: "병변 이름을 알고 오실 필요는 없습니다. 의료진이 확대경으로 모양과 분포를 살펴 제거할 부위를 정합니다. 색이나 모양이 변하는 등 추가 검사가 필요한 병변은 원장님이 필요한 검사와 그 이유를 먼저 설명합니다." },
  { quote: "튀어나온 점이나 쥐젖도 기본 가격에 포함되나요?", answer: `${EXTRA_REMOVAL_TARGETS}은 기본 제거비에 추가 비용이 붙습니다. 추가 금액은 ${EXTRA_REMOVAL_SUMMARY}입니다.` },
  { quote: "얼굴에 편평사마귀가 100개 정도면 얼마인가요?", answer: `${FLAT_WART_FACE_SUMMARY} 목까지 함께 제거할 때에는 얼굴·목 패키지 가격을 따로 안내합니다.` },
  { quote: "얼굴과 목의 시술 범위는 어디까지인가요?", answer: `얼굴은 이마부터 턱선까지입니다. ${FLAT_WART_NECK_SCOPE}` },
  { quote: "편평사마귀 상체 패키지 가격과 제외 부위는 어떻게 되나요?", answer: `1회 시술 기준 ${FLAT_WART_PACKAGE_SUMMARY}입니다. ${FLAT_WART_PACKAGE_NOTE} ${FLAT_WART_EXCLUSION}` },
  { quote: "흉터가 걱정되는데 어떻게 시술하나요?", answer: SPOT_RETOUCH.reason + " 병변의 깊이와 피부 상태에 따라 흉터나 색소 변화가 생길 수 있어, 한 번에 깊게 제거하기보다 회복을 살피며 치료합니다." },
  { quote: "남거나 다시 올라온 병변은 언제 리터치하나요?", answer: SPOT_RETOUCH.timing + " " + SPOT_RETOUCH.cost },
  { quote: "시술이 많이 아픈가요?", answer: "시술 전 마취 연고를 충분히 바른 뒤 진행합니다. 통증에 민감하거나 이전 시술이 힘드셨다면 미리 말씀해 주세요. 시술 중에도 불편한 정도를 의료진에게 알려주시면 상태를 살피며 진행합니다." },
  { quote: "집에서 관리하다 궁금한 점이 생기면요?", answer: "보호재·연고 사용과 세안 방법은 시술 부위에 맞춰 안내합니다. 회복 중 궁금한 변화가 있으면 진료시간 내 카카오톡으로 문의해 주세요. 붓기나 통증이 심해지거나 고름·발열이 생기면 진료를 받아야 합니다." },
];

const TARGETS = [
  {
    icon: <Point />,
    title: "점",
    body: "색소성 병변입니다. 크기와 깊이에 따라 접근이 달라집니다.",
  },
  {
    icon: <Grain />,
    title: "편평사마귀",
    body: "이마·볼에 오톨도톨하게 번지는 바이러스성 병변입니다. 넓게 퍼진 경우 여러 번 나눠 진행합니다.",
  },
  {
    icon: <CircleDot />,
    title: "쥐젖",
    body: "목·눈가에 생기는 살색 돌기입니다. 마찰이 많은 부위에 잘 생깁니다.",
  },
];

const SPOT_LASERS = [
  {
    id: "shine-peel",
    title: "샤인필 어븀야그 레이저",
    wavelength: "2,940nm Er:YAG Laser",
    body: "피부 조직의 수분에 잘 흡수되는 파장을 사용해 피부 표면을 정밀하게 제거합니다. 주변에 남는 열이 상대적으로 적어 얕은 병변을 제거할 때 고려할 수 있습니다.",
    targets: ["편평사마귀", "얕은 점", "표피에 국한된 검버섯과 돌출성 병변"],
  },
  {
    id: "upulse",
    title: "유펄스 CO₂ 레이저",
    wavelength: "10,600nm CO₂ Laser",
    body: "짧은 시간에 에너지를 전달해 조직을 제거합니다. 열로 조직을 응고시켜 지혈을 도울 수 있어, 다양한 크기와 깊이의 병변에 사용합니다.",
    targets: ["점·돌출점", "편평사마귀", "검버섯", "쥐젖", "비립종", "피지샘증식증"],
  },
] as const;

const LASER_COMPARISON = [
  ["파장", "2,940nm", "10,600nm"],
  ["주요 특징", "정밀한 표면 제거", "다양한 깊이의 병변 제거"],
  ["주변 조직의 열 반응", "잔류 열이 상대적으로 적음", "열응고 효과가 있음"],
  ["통증", "얕은 병변에서 통증 부담을 고려해 선택 가능", "시술 깊이·범위에 따라 다름"],
  ["회복", "얕게 제거할 때 회복 부담을 고려해 선택 가능", "시술 깊이·범위에 따라 다름"],
  ["편평사마귀", "진찰 후 가능", "진찰 후 가능"],
  ["얕은 점", "진찰 후 가능", "진찰 후 가능"],
  ["깊은 점·돌출점", "본원 어븀야그 시술 대상 제외", "진찰 후 결정"],
  ["두꺼운 검버섯", "본원 어븀야그 시술 대상 제외", "진찰 후 결정"],
  ["레이저 선택 추가 비용", "없음", "없음"],
] as const;

const AFTERCARE = [
  { title: "상처 보호", body: "안내받은 드레싱을 사용하세요. 연고를 처방받으셨다면 설명드린 횟수와 방법대로 바릅니다." },
  {
    title: "딱지 유지",
    body: "딱지는 손으로 떼거나 문지르지 마세요. 습윤 드레싱 아래에서는 단단한 딱지가 보이지 않을 수도 있습니다.",
  },
  {
    title: "자외선 차단",
    body: "상처가 열려 있을 때는 모자와 그늘로 햇빛을 피하세요. 표면이 닫히고 진물·출혈이 멎으면 선크림을 사용합니다.",
  },
  {
    title: "경과 확인",
    body: "통증·열감이 심해지거나 고름, 퍼지는 붉은 기가 생기면 연락해 주세요. 남은 병변은 피부가 아문 뒤 다시 봅니다.",
  },
];

const graph = buildGraph({
  path: "/skin/spot",
  name: "잡티 제거 (점·편평사마귀·쥐젖) – 일산한의원",
  description: `${laserDescription} 편평사마귀 1회 기준 ${FLAT_WART_PACKAGE_SUMMARY}입니다. ${SPOT_LASER_FEE_NOTE}`,
  about: {
    "@type": "MedicalCondition",
    name: "피부 양성 병변",
    alternateName: ["점", "편평사마귀", "쥐젖"],
  },
  faq: [
    ...faqEntities(QUESTIONS.map((q) => ({ q: q.quote, a: q.answer }))),
    ...faqEntities(clinicFaqItems("/skin/spot")),
    ...localFaqEntities("/skin/spot"),
  ],
});

export default function SkinSpotPage() {
  return (
    <>
      <JsonLd graph={graph} />
      <SkinTreatmentHeader
        kind="spot"
        title="점 한두 개만 빼도 되나요?"
        description={`네. 신경 쓰이는 곳만 골라서 빼실 수 있습니다. 점·편평사마귀·검버섯은 한 개에 ${painWon(FLAT_WART_FACE_PRICES[0].price)}입니다.`}
        extra={<>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {FLAT_WART_FACE_PRICES.slice(1).map(row => <div key={row.name} className="flex justify-between gap-3 py-3">
              <dt>{row.name}</dt><dd className="font-bold tabular-nums text-primary">{painWon(row.price)}</dd>
            </div>)}
          </dl>
          <p className="mt-3 text-sm leading-6 text-muted">첫 시술 기준 · 부가세 포함</p>
          <p className="mt-1 text-base leading-7">{EXTRA_REMOVAL_TARGETS}은 비용이 더 듭니다.</p>
        </>}
        />
      <SectionJumpNav label="잡티 제거 안내 목차" items={[["prices", "시술 비용"], ["lasers", "레이저 비교"], ["skin-visit", "진찰·시술 과정"], ["retouch", "리터치 안내"], ["skin-faq", "자주 묻는 질문"], ["skin-aftercare", "회복 관리"], ["spot-questions", "질문별 글"]]} />

      {/* ── 비용 안내 ── */}
      <section id="prices" className="scroll-mt-28 bg-[var(--bg)]">
        <div className="section-padding !pt-8 md:!pt-12">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">잡티 제거 시술비</h2>
            </div>

            <div className="mx-auto mt-6 max-w-4xl space-y-8">
              <SpotRemovalPrices />
            </div>
          </SectionReveal>
        </div>
      </section>

      <section id="lasers" className="section-padding scroll-mt-28 bg-[var(--surface)]">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">어떤 레이저를 선택하면 되나요?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SPOT_LASERS.map(laser => (
              <article key={laser.id} className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                <Image src={`/images/devices/${laser.id}.webp`} alt={`${laser.title} 장비`} width={164} height={164} className="mx-auto h-40 w-40 object-contain" />
                <h3 className="mt-4 text-xl font-semibold text-ink">{laser.title}</h3>
                <p className="mt-2 font-semibold text-primary">{laser.wavelength}</p>
                <p className="mt-3 leading-relaxed text-muted">{laser.body}</p>
                <h4 className="mt-4 font-semibold text-ink">일산한의원 시술 대상</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                  {laser.targets.map(target => <li key={target}>{target}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-4 leading-relaxed text-muted">깊거나 두꺼운 병변은 진찰 후 CO₂ 등 적합한 시술을 안내합니다.</p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card">
            <table className="w-full table-fixed break-keep text-left text-sm leading-relaxed sm:text-base">
              <caption className="sr-only">샤인필 어븀야그와 유펄스 CO₂ 비교</caption>
              <thead className="bg-surface text-ink">
                <tr><th scope="col" className="w-[28%] p-2.5 sm:p-4">구분</th><th scope="col" className="p-2.5 sm:p-4">샤인필 어븀야그</th><th scope="col" className="p-2.5 sm:p-4">유펄스 CO₂</th></tr>
              </thead>
              <tbody>
                {LASER_COMPARISON.map(([label, erbium, co2]) => (
                  <tr key={label} className="border-t border-line last:bg-surface last:font-semibold [&>*]:align-top">
                    <th scope="row" className="p-2.5 font-semibold text-ink sm:p-4">{label}</th>
                    <td className="p-2.5 text-muted sm:p-4">{erbium}</td>
                    <td className="p-2.5 text-muted sm:p-4">{co2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">통증, 회복 기간, 흉터 및 색소침착 가능성은 병변의 깊이와 시술 범위, 피부 상태에 따라 달라질 수 있습니다.</p>
        </div>
      </section>

      <PatientJourney id="skin-visit" title="제거 전 진찰부터 회복 확인까지" intro="마취는 어떻게 하는지, 언제부터 세안할 수 있는지, 자국이 남으면 어떻게 관리할지 차례로 설명해 드립니다." steps={SKIN_JOURNEY} />

      <section aria-label="잡티제거 상담과 시술 공간" className="section-padding !py-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-line bg-card"><Image src="/images/skin/analysis-hand.webp" width={1536} height={1024} sizes="(max-width: 640px) 100vw, 520px" alt="피부 사진에서 치료 부위를 짚어 설명하는 예시" className="aspect-[3/2] w-full object-cover" /><figcaption className="p-5"><h3 className="text-lg font-bold">01 · 어느 부위까지 뺄까요?</h3><p className="mt-2 text-base leading-relaxed text-muted">화면에서 신경 쓰이는 곳을 짚어 주세요. 원장님이 제거할 부위와 비용을 먼저 말씀드립니다.</p></figcaption></figure>
          <figure className="overflow-hidden rounded-2xl border border-line bg-card"><Image src="/images/clinic/laser-room.webp" width={1280} height={960} sizes="(max-width: 640px) 100vw, 520px" alt="일산한의원 피부 진료실의 레이저 장비와 시술대" className="aspect-[3/2] w-full object-cover" /><figcaption className="p-5"><h3 className="text-lg font-bold">02 · 진찰한 원장님이 시술합니다</h3><p className="mt-2 text-base leading-relaxed text-muted">눈을 보호한 뒤 시술합니다. 집에 돌아가서 언제 세안하고 어떻게 관리할지도 알려드려요.</p></figcaption></figure>
        </div>
      </section>
      <section id="retouch" className="section-padding scroll-mt-28 !py-10">
        <div className="mx-auto max-w-3xl rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h2 className="text-2xl font-semibold leading-snug text-ink">남거나 다시 올라온 병변, 리터치로 이어서 봅니다</h2>
          <p className="mt-4 text-base leading-8 text-muted">{SPOT_RETOUCH.reason}</p>
          <p className="mt-3 text-base leading-8 text-muted">{SPOT_RETOUCH.timing}</p>
          <p className="mt-5 rounded-xl bg-card p-4 text-base font-semibold leading-8 text-primary">{SPOT_RETOUCH.cost}</p>
          <p className="mt-3 text-sm leading-7 text-muted">어븀야그와 CO₂ 시술 모두 리터치 기준을 동일하게 적용합니다. 시술 날짜와 회복 상태를 진료에서 확인합니다.</p>
          <Link href={postPath("skin", "일산-편평사마귀-가격")} className="mt-3 inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">편평사마귀 시술 범위와 비용 자세히 보기 →</Link>
        </div>
      </section>

      {/* ── 환자분들의 질문 ── */}
      <section id="skin-faq" className="scroll-mt-28 bg-[var(--surface)]">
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
            </div>

            <PatientQuestions items={QUESTIONS} />
          </SectionReveal>
        </div>
      </section>

      {/* ── 제거 대상 ── */}
      <section className="bg-[var(--bg)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<CircleDot size={15} />} label="제거 대상" />
              <div className="mt-4">
                <TwoTone as="h2" lead="이런 것을 " accent="제거합니다" />
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TARGETS.map((t) => (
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

      {/* ── 시술 후 관리 ── */}
      <section id="skin-aftercare" className="scroll-mt-28 bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge icon={<ListCheck size={15} />} label="시술 후 관리" />
              <div className="mt-4">
                <TwoTone as="h2" lead="상처가 " accent="아물 때까지" />
              </div>
            </div>

            <ol className="mx-auto mt-14 max-w-2xl">
              {AFTERCARE.map((a, i) => (
                <NumberedStep
                  key={a.title}
                  index={i + 1}
                  title={a.title}
                  body={a.body}
                  last={i === AFTERCARE.length - 1}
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
                <TwoTone
                  as="h2"
                  lead="이런 경우 "
                  accent="미리 말씀해주세요"
                />
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl">
              <DefinitionCard
                title="시술 전 알려주세요"
                body="켈로이드 체질이거나 상처가 잘 아물지 않는 편이면 미리 알려주세요. 편평사마귀는 바이러스성이라 제거 후에도 재발할 수 있습니다. 모양이나 색이 최근 변한 병변은 제거하지 않고 원장님이 추가 검사가 필요한지 먼저 판단합니다."
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="section-padding !pb-0">
        <div className="mx-auto max-w-3xl rounded-xl border border-line bg-surface p-6">
          <h2 className="text-xl font-semibold text-ink">눈가·볼의 비립종도 상담합니다</h2>
          <p className="mt-3 leading-7 text-muted">일산한의원은 비립종 제거를 시행합니다. 하얀 알갱이를 여드름·편평사마귀 등과 구분하고, 위치와 개수에 맞춰 제거 범위·비용·회복 관리를 안내합니다.</p>
          <Link href="/skin/일산-비립종-제거-압출" className="mt-4 inline-block py-2 font-semibold text-primary underline underline-offset-4">비립종 제거·압출 질문과 답 →</Link>
        </div>
      </section>
      <ClinicPatientQuestions path="/skin/spot" />
      <SpotQuestionGuide />
      <section aria-labelledby="other-skin-title" className="border-y border-line bg-[var(--surface)] px-6 py-10">
        <div className="mx-auto max-w-3xl">
          <h2 id="other-skin-title" className="font-serif text-2xl font-semibold text-ink">색소·탄력·얼굴 제모도 함께 살펴보세요</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-muted">잡티 제거 외에 색소·탄력·제모가 고민이라면 아래에서 진료와 비용을 확인하세요.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link href="/skin/toning" className="rounded-xl border border-line bg-card p-5 hover:border-primary"><h3 className="text-lg font-semibold text-ink">{GENESIS_TONING.name} →</h3><p className="mt-2 text-base leading-relaxed text-muted">{TONING_SESSION} {painWon(GENESIS_TONING.price)} · {SKIN_LASER_AFTERCARE} 포함</p></Link>
            <Link href="/skin/pigmentation" className="rounded-xl border border-line bg-card p-5 hover:border-primary"><h3 className="text-lg font-semibold text-ink">{PIGMENTATION_PRICES.facePackage} →</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">얼굴 전체 1회 {painWon(PIGMENTATION_PRICES.single)} · {SKIN_LASER_AFTERCARE} 포함</p></Link>
            <Link href="/skin/hair-removal" className="rounded-xl border border-line bg-card p-5 hover:border-primary"><h3 className="text-lg font-semibold text-ink">얼굴 제모 →</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">남녀 공통 · 엘리멘트 TL<br />인중＋앞턱·얼굴전체 가격과 관리</p></Link>
            <Link href="/skin/lifting" className="rounded-xl border border-line bg-card p-5 hover:border-primary"><h3 className="text-lg font-semibold text-ink">리프팅 →</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">턱선·볼 처짐·탄력<br />슈링크·볼뉴머 질문과 비용</p></Link>
          </div>
          <Link href={postPath("skin", "기미-주근깨-흑자-차이")} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4">기미·주근깨·흑자, 어떻게 구분하나요? →</Link>
        </div>
      </section>


      <LocalBlock {...LOCAL_BLOCKS["/skin/spot"]} />


      {/* ── CTA ── */}
      <section id="skin-booking" aria-labelledby="skin-booking-title" className="scroll-mt-28 bg-[var(--surface)]">
        <div className="section-padding">
          <SectionReveal>
            <div className="mb-8 text-center">
              <Link
                href="/skin"
                className="text-[14px] font-medium text-primary transition-colors duration-200 hover:text-tan"
              >
                피부 진료 질문과 답 더 보기 &rarr;
              </Link>
            </div>
            <h2 id="skin-booking-title" className="text-center text-xl font-semibold text-ink">피부 시술 예약</h2>
            <p className="mx-auto mb-5 mt-2 max-w-3xl text-center text-base leading-7 text-muted">카카오톡으로 제거하고 싶은 부위와 방문 희망일을 남겨주세요. 시술 범위와 비용, 예약 가능한 시간을 안내해 드립니다.</p>
            <ConsultationActions kakaoLabel="카카오톡으로 피부 시술 예약 문의" className="mx-auto max-w-3xl" />
          </SectionReveal>
        </div>
      </section>

      <MobileConsultationBar label="시술 범위·비용 문의" />
    </>
  );
}
