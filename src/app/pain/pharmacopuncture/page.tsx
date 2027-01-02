import PainTreatmentGuide, { type TreatmentGuide } from "@/components/PainTreatmentGuide";
import { pageMetadata } from "@/lib/page-metadata";
import { PAIN_PRICES as prices, PHARMACOPUNCTURE_NOTE } from "@/lib/pricing";

const guide: TreatmentGuide = {
  path: "/pain/pharmacopuncture",
  name: "초음파 유도하 약침치료",
  title: "일산 초음파 유도하 약침치료 | 종류와 1회 비용",
  photo: "ultrasound",
  description: "원장님이 초음파 화면으로 치료할 부위와 바늘 끝의 위치를 보면서 약침을 놓는 치료입니다.",
  example: "옷을 입을 때 어깨 앞쪽이 아프다면, 소매에 팔을 넣는 동작을 해 보세요. 어느 각도에서 아픈지 보고 필요하면 초음파로 힘줄을 확인합니다. 화면을 보면서 약침을 쓸지 설명해 드립니다.",
  prices: [
    ["기본 통원약침(포도당 5%)", prices.dextrose],
    ["소염약침 · 봉침 각각", prices.dextrose],
    ["재생약침(PDRN) · 태반약침 각각", prices.pdrn],
  ],
  priceNote: "근골격계 통증 치료에 쓰는 약침의 " + PHARMACOPUNCTURE_NOTE + " 추나와 함께 받으면 추나 금액에 포함된 기본 진료비를 다시 더하지 않습니다.",
  steps: [
    ["통증을 느끼는 위치를 찾습니다", "가만히 있을 때도 아픈지, 물건을 들거나 돌릴 때만 아픈지 말씀해 주세요. 원장님이 직접 움직임과 힘을 확인하고 아픈 곳을 눌러 봅니다."],
    ["필요한 경우 초음파 화면을 함께 봅니다", "통증이 생기는 동작과 초음파에서 보이는 부위를 비교합니다. 침과 물리치료로 일상 동작이 편해지고 있다면 약침을 추가하지 않고 경과를 볼 수 있습니다."],
    ["치료 부위와 약침 종류를 설명합니다", "약침이 필요하면 어떤 약침을 어디에 쓸지, 비용과 주의사항은 무엇인지 먼저 설명합니다. 치료할 때는 초음파로 주변 조직과 바늘의 위치를 확인합니다."],
  ],
  precautions: "복용 중인 약과 알레르기, 이전에 약침을 맞은 뒤 심하게 붓거나 가려웠던 경험을 알려주세요. 치료 후 멍이나 통증이 생길 수 있고 감염이나 알레르기 반응도 나타날 수 있습니다.",
  after: "맞은 곳이 붉어지고 열이 나거나 통증이 심해지면 바로 원장님 진찰을 받으세요. 숨쉬기 어렵거나 목이 붓는다면 바로 119에 연락하세요.",
  faq: [
    { q: "초음파 검사를 받으면 약침도 맞아야 하나요?", a: "검사와 치료는 따로 결정합니다. 진찰과 검사 결과를 함께 보고 일반 침치료나 물리치료로 시작할 수 있습니다." },
    { q: "오래 아프면 재생약침을 쓰나요?", a: "아팠던 기간만으로 정하지 않습니다. 힘을 줄 때의 통증, 움직임과 진찰 소견을 바탕으로 어떤 약침을 쓸지 정합니다. 재생약침이라는 이름이 손상된 조직의 회복을 보장하는 것은 아닙니다." },
    { q: "다음 진료 때 무엇을 말씀드리면 되나요?", a: "예를 들어 어깨라면 머리를 감을 때 팔이 얼마나 올라가는지, 아픈 쪽으로 누울 때 잠에서 깨는지 비교해 주세요. 불편이 줄어든 정도와 지속 시간을 보고 다음 치료를 정합니다." },
  ],
  links: [
    ["/pain/소염약침-재생약침-차이", "소염약침과 재생약침의 차이"],
    ["/pain/약침-맞은자리-붓기", "약침을 맞은 자리가 부었을 때"],
    ["/pain/일반-침치료만-받아도", "일반 침치료만 받아도 될까요?"],
    ["/examination", "원내 초음파 검사 안내"],
    ["/pain/chuna", "추나치료 과정과 비용"],
  ],
};

export const metadata = pageMetadata(guide);

export default function Page() {
  return <PainTreatmentGuide guide={guide} />;
}
