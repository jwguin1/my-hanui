import { CLINIC } from "./clinic";
import type { ReactNode } from "react";
import { PAIN_PRICE_FAQS, HERBAL_PRICE_FAQS } from "@/lib/visit-guide";
import type { LocalFaq } from "@/components/LocalBlock";
import { faqEntities, type FaqEntity } from "@/lib/schema";
import { FLAT_WART_FACE_SUMMARY, EXTRA_REMOVAL_TARGETS } from "@/lib/pricing";

export type LocalBlockData = {
  title: string;
  paragraphs: [ReactNode, string];
  faqs: LocalFaq[];
};

const ACCESS =
  "풍산역 2번 출구에서 도보 1분 · 이마트 풍산점 3층 · 4~7층 주차장 3시간 무료";

const FAQ_ACCESS: LocalFaq[] = [
  {
    q: "풍산역에서 얼마나 걸리나요?",
    a: "경의중앙선 풍산역 2번 출구에서 도보 1분입니다. 이마트 풍산점 3층으로 오시면 됩니다.",
  },
  {
    q: "주차가 가능한가요?",
    a: "이마트 풍산점 4~7층 주차장을 이용하시면 3시간 무료주차가 됩니다. 편한 층에 주차하신 뒤 3층으로 오시면 됩니다.",
  },
];

/** 진료 페이지 경로 → 지역 문단 블록 */
export const LOCAL_BLOCKS: Record<string, LocalBlockData> = {
  "/pain/acute": {
    title: "오늘 침치료를 받으려면",
    paragraphs: [
      "예약 없이 오셔도 당일에 침과 물리치료를 받으실 수 있습니다.",
      ACCESS,
    ],
    faqs: [
      PAIN_PRICE_FAQS[0],
      {
        q: "일산에서 오늘 바로 침 치료가 되나요?",
        a: "예약 없이 오셔도 당일 침·물리치료가 가능합니다. 다친 직후일수록 빨리 오시는 편이 좋습니다.",
      },
      ...FAQ_ACCESS,
    ],
  },

  "/pain/chronic": {
    title: "다시 진료받으러 오실 때",
    paragraphs: [
      "전에 받은 검사 결과가 있다면 가지고 오세요. 어떤 치료를 받았을 때 얼마나 편했는지도 알려주세요.",
      ACCESS,
    ],
    faqs: [
      ...PAIN_PRICE_FAQS,
      ...FAQ_ACCESS,
    ],
  },

  "/accident": {
    title: "교통사고 진료를 받으러 오실 때",
    paragraphs: [
      "신분증을 챙겨 오시고 데스크에 보험사 이름과 대인 접수번호를 알려주세요.",
      ACCESS,
    ],
    faqs: [
      {
        q: "일산에서 교통사고 치료를 받으면 비용이 드나요?",
        a: "대인 접수번호를 알려주시면 지급보증 범위를 확인합니다. 보증된 사고 치료비는 보험사에 청구하며, 환자가 따로 부담할 항목은 시술 전에 안내합니다.",
      },
      ...FAQ_ACCESS,
    ],
  },

  "/internal/dyspepsia": {
    title: "소화불량 진료를 받으러 오실 때",
    paragraphs: [
      "갑자기 체하셨다면 언제부터 명치가 답답했는지 말씀해 주세요. 당일 침 치료도 가능합니다.",
      ACCESS,
    ],
    faqs: [
      ...HERBAL_PRICE_FAQS,
      {
        q: "일산에서 체했을 때 당일 진료가 되나요?",
        a: `예약 없이 오셔도 당일 진료가 가능합니다. ${CLINIC.receptionNote}`,
      },
      ...FAQ_ACCESS,
    ],
  },

  "/autonomic/care": {
    title: "어지럼·이명 진료를 받으러 오실 때",
    paragraphs: [
      "언제 처음 불편하셨는지, 증상이 얼마나 이어지는지 말씀해 주세요. 전에 받은 검사 결과가 있다면 함께 봅니다.",
      ACCESS,
    ],
    faqs: [
      {
        q: "일산에서 이명 치료는 몇 회쯤 받아야 하나요?",
        a: "먼저 침·물리치료를 3~5회 진행하며 반응을 봅니다. 변화가 없으면 추나·약침·한약으로 접근을 바꿉니다.",
      },
      ...FAQ_ACCESS,
    ],
  },

  "/diet/program": {
    title: "감비환 첫 상담 전에",
    paragraphs: [
      "드시는 약이 있다면 약 봉투나 사진을 챙겨 주세요. 처음 상담은 한의원에서 진행합니다.",
      ACCESS,
    ],
    faqs: [
      {
        q: "일산에서 다이어트 한약 상담은 얼마나 걸리나요?",
        a: "첫 상담은 약 10분입니다. 체중 변화, 식사·수면 패턴과 복용 중인 약을 확인합니다. 접수나 추가 검사 시간은 별도입니다.",
      },
      ...FAQ_ACCESS,
    ],
  },

  "/skin/spot": {
    title: "피부 시술을 예약하려면",
    paragraphs: [
      "오실 수 있는 날짜와 시술받고 싶은 부위를 카카오톡으로 알려주세요.",
      ACCESS,
    ],
    faqs: [
      {
        q: "일산에서 점 빼는 비용은 얼마인가요?",
        // 금액을 여기 적지 않는다 — lib/pricing.ts 가 정본이다
        a: `${FLAT_WART_FACE_SUMMARY} ${EXTRA_REMOVAL_TARGETS}은 개수에 따라 비용이 추가됩니다.`,
      },
      ...FAQ_ACCESS,
    ],
  },
};

/** 지역 FAQ 를 FAQPage JSON-LD 의 mainEntity 형태로 변환 */
export function localFaqEntities(path: string): FaqEntity[] {
  return faqEntities(LOCAL_BLOCKS[path]?.faqs ?? []);
}
