import ConsultationActions from "@/components/ConsultationActions";
import Link from "next/link";

export default function VisitBooking() {
  return (
    <section id="skin-booking" aria-labelledby="booking-title" className="mt-5 scroll-mt-24 rounded-2xl border border-line bg-card p-4 sm:p-5">
      <h2 id="booking-title" className="text-lg font-semibold text-ink">피부 시술 예약 문의</h2>
      <p className="mt-1 break-keep text-base leading-7 text-muted">
        방문을 원하시는 날짜와 시간, 궁금한 시술이나 상담받고 싶은 부위를 알려주세요. 예약 가능한 시간을 안내해 드립니다.
      </p>
      <ConsultationActions className="mt-3 sm:justify-start" kakaoLabel="카카오톡으로 예약 문의" />
      <Link href="/skin/spot" className="mt-1 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
        점·편평사마귀 시술 안내 보기
      </Link>
    </section>
  );
}
