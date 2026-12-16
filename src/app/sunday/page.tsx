import Link from "next/link";
import VisitGuide from "@/components/VisitGuide";
import { CLINIC, CLINIC_HOURS_WEEKEND } from "@/lib/clinic";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 3600;
const info = {
  path: "/sunday",
  title: "일산 일요일 진료 한의원 | 토·일·공휴일 점심시간 없이 진료",
  description: "토·일·공휴일 " + CLINIC_HOURS_WEEKEND + ", 접수 마감 " + CLINIC.receptionClose.weekendAndHoliday + ". 설날·추석 당일은 쉽니다. 방문 날짜별 휴진 여부와 의료진, 주차를 확인하세요.",
} as const;
export const metadata = pageMetadata(info);

const questions = [
  { q: "일요일에 예약 없이 침 치료를 받을 수 있나요?", a: "네. 진료일에는 예약 없이 침·기본 물리치료를 받으실 수 있습니다. " + CLINIC.receptionClose.weekendAndHoliday + "까지 접수해 주세요." },
  { q: "공휴일 낮 1시에도 접수할 수 있나요?", a: "네. 주말과 공휴일 진료일에는 점심시간 없이 진료합니다. 평일과 겹치는 공휴일에도 주말 접수 마감 시간을 적용합니다." },
  { q: "일요일에 교통사고 진료도 가능한가요?", a: "네. 자동차보험으로 방문하실 때는 보험사와 대인 접수번호를 알려주세요. 지급보증 확인 절차를 안내합니다.", href: "/accident", label: "교통사고 진료 안내" },
  { q: "주말에 피부 시술을 받으려면 어떻게 예약하나요?", a: "희망 날짜와 시간, 시술 부위를 카카오톡이나 전화로 알려주세요. 시술마다 필요한 시간이 달라 예약 가능한 시간을 먼저 확인해 드립니다.", href: "/skin", label: "피부 시술 안내" },
  { q: "설날이나 추석 당일에도 문을 여나요?", a: CLINIC.holidayClosedNote, href: "/contact#holiday-schedule", label: "명절 진료일 보기" },
];

export default function SundayPage() {
  return (
    <VisitGuide {...info} questions={questions}>
      <div>
        <h2 className="font-serif text-xl font-semibold text-ink">일요일 점심에 오셔도 됩니다</h2>
        <p className="mt-3 leading-7 text-muted">침·물리치료는 예약 없이 접수할 수 있습니다. 주말에는 진료 종료보다 접수가 먼저 끝나니 도착 예정 시각을 확인해 주세요.</p>
      </div>
      <div>
        <h2 className="font-serif text-xl font-semibold text-ink">주말에 검사나 시술을 원하시면</h2>
        <p className="mt-3 leading-7 text-muted">원하시는 검사나 피부 시술을 미리 알려주세요. 해당 날짜에 가능한지, 방문 전 준비가 필요한지 확인해 드립니다.</p>
        <Link href="/examination" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">원내 검사와 준비사항 →</Link>
      </div>
    </VisitGuide>
  );
}
