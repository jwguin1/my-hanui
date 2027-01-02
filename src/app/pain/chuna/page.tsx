import PainTreatmentGuide, { type TreatmentGuide } from "@/components/PainTreatmentGuide";
import { pageMetadata } from "@/lib/page-metadata";
import { PAIN_PRICES as prices, PAIN_INSURANCE_NOTE } from "@/lib/pricing";

const guide: TreatmentGuide = {
  path: "/pain/chuna",
  name: "추나치료",
  title: "일산 추나치료 | 단순·복잡추나 비용과 진료 과정",
  photo: "chuna",
  description: "손으로 움직임을 개선합니다. 원장님이 굳은 관절을 부드럽게 움직이고 주변 근육을 풀어 드리는 치료입니다.",
  example: "침과 물리치료를 받고 통증은 줄었는데 주차할 때 고개가 잘 돌아가지 않나요? 진료실에서 평소처럼 뒤를 돌아봐 주세요. 왼쪽과 오른쪽이 얼마나 다르고 어느 지점부터 아픈지 확인합니다.",
  prices: [["단순추나", prices.simpleChuna], ["복잡추나", prices.complexChuna]],
  priceNote: PAIN_INSURANCE_NOTE + " 보험 적용 여부와 남은 횟수는 치료 전에 확인해 드립니다.",
  steps: [
    ["불편한 동작을 확인합니다", "허리를 숙이기 힘든지, 앉았다 일어설 때 아픈지 말씀해 주세요. 저림이나 힘 빠짐이 있으면 원장님이 감각과 근력도 확인합니다."],
    ["움직일 범위와 강도를 정합니다", "원장님이 직접 진찰한 뒤 침과 물리치료만으로 충분한지, 추나를 함께 할지 설명합니다. 추나를 할 때는 몸을 받치고 관절을 천천히 움직이며 불편한 지점을 확인합니다."],
    ["처음 불편했던 동작을 다시 해 봅니다", "고개를 돌릴 때 보이는 범위나 의자에서 일어날 때의 불편을 비교합니다. 다음 진료에서는 일할 때나 걸을 때도 변화가 이어지는지 함께 살펴봅니다."],
  ],
  precautions: "최근 다친 적이 있거나 골절, 골다공증, 척추 수술 이력이 있다면 말씀해 주세요. 피가 잘 굳지 않게 하는 약을 드시는지도 알려주세요.",
  after: "치료한 부위가 일시적으로 뻐근할 수 있습니다. 억지로 늘리지 마세요. 통증이 심해지거나 저림이 새로 생기면 예약일까지 기다리지 말고 바로 원장님 진찰을 받으세요.",
  faq: [
    { q: "허리디스크가 있으면 추나를 꼭 받아야 하나요?", a: "디스크 진단만으로 추나를 결정하지 않습니다. 다리로 뻗치는 통증과 힘, 걸을 수 있는 시간, 허리를 움직일 때의 변화를 함께 봅니다. 이전에 찍은 영상이 있으면 진찰에 참고합니다." },
    { q: "단순추나와 복잡추나 중 어떤 치료를 예약하나요?", a: "미리 고르지 않으셔도 됩니다. 진찰 후 원장님이 필요한 치료 방법과 그에 따른 본인부담금을 설명합니다." },
    { q: "체외충격파도 같이 받으면 비용이 더 드나요?", a: "일산한의원에서 건강보험 추나치료와 함께 시행하는 체외충격파에는 별도 비용을 받지 않습니다. 약침을 추가하는 경우에는 비급여 약침 비용을 따로 안내합니다." },
  ],
  links: [
    ["/pain/추나-체외충격파-같이", "추나와 체외충격파를 함께 하는 이유"],
    ["/pain/추나후-뻐근함", "추나 후 뻐근할 때 생활관리"],
    ["/pain/허리디스크-수술안하고", "허리디스크 진찰에서 확인하는 것"],
    ["/pain/pharmacopuncture", "초음파 유도하 약침치료"],
    ["/accident", "교통사고 자동차보험 접수 안내"],
  ],
};

export const metadata = pageMetadata(guide);

export default function Page() {
  return <PainTreatmentGuide guide={guide} />;
}
