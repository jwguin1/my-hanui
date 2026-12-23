import Link from "next/link";
import VisitGuide from "@/components/VisitGuide";
import { CLINIC } from "@/lib/clinic";
import { CARE_GUIDE } from "@/lib/care-guide";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 3600;
const info = {
  path: "/night",
  title: "일산 야간진료 한의원 | 평일 저녁 8시까지 · 풍산역 도보 1분",
  description: CLINIC.weekdayClose + " 진료하며 평일 접수는 " + CLINIC.receptionClose.weekday + "에 마감합니다. 퇴근 후 당일 진료, 소요시간, 수요일 휴진과 주차 안내를 확인하세요.",
} as const;
export const metadata = pageMetadata(info);

const questions = [
  { q: "저녁 7시 40분에 도착하면 접수할 수 있나요?", a: "평일 일반 접수는 " + CLINIC.receptionClose.weekday + "에 마감합니다. 도착이 늦어질 것 같으면 출발 전에 전화로 다음 진료 가능 시간을 확인해 주세요." },
  { q: "수요일 저녁에도 진료하나요?", a: CLINIC.closedNote + " " + CLINIC.holidayClosedNote + " 방문 날짜를 선택하시면 그날의 일정을 확인할 수 있습니다." },
  { q: "평일이 공휴일이면 저녁에도 진료하나요?", a: "공휴일 진료일에는 " + CLINIC.receptionClose.weekendAndHoliday + "에 접수를 마치고 " + CLINIC.hours.holiday.closes + "에 진료를 마칩니다.", href: "/sunday", label: "공휴일 진료 안내" },
  { q: "퇴근 후 초음파 검사도 받을 수 있나요?", a: "검사 부위와 도착 예정 시간을 알려주시면 당일 검사 가능 여부를 확인해 드립니다. 검사나 피부 시술은 일반 접수 마감보다 일찍 오셔야 할 수 있습니다.", href: "/examination", label: "초음파·혈액검사 안내" },
  { q: "24시간 진료하거나 입원할 수 있나요?", a: "일산한의원은 외래 진료를 합니다. 24시간 응급실과 입원실은 운영하지 않습니다.", href: "/blog/일산-야간진료-24시병원", label: "야간 외래와 119 연락이 필요한 상황" },
];

export default function NightPage() {
  return (
    <VisitGuide {...info} questions={questions}>
      <div>
        <h2 className="font-serif text-xl font-semibold text-ink">퇴근 후 침·물리치료 소요시간</h2>
        <p className="mt-3 leading-7 text-muted">예약 없이 당일 방문하실 수 있습니다. {CARE_GUIDE.time} 추가 치료까지 원하시면 출발 전에 가능한 시간을 문의해 주세요.</p>
      </div>
      <div>
        <h2 className="font-serif text-xl font-semibold text-ink">교통사고 당일 저녁에 오실 때</h2>
        <p className="mt-3 leading-7 text-muted">보험사와 대인 접수번호를 준비하고 사고 시각과 불편한 부위를 알려주세요. 자동차보험 지급보증을 확인합니다.</p>
        <Link href="/accident" className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">자동차보험 진료 절차 →</Link>
      </div>
    </VisitGuide>
  );
}
