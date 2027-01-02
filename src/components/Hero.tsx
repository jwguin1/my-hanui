import Link from "next/link";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_PHYSICIAN_COUNT } from "@/lib/schema";
import { RoomGallery, CareSelector } from "./VisitGallery";
import styles from "./Visit.module.css";

const visitLinks = [
  ["평일 야간진료", CLINIC.hours.weekdayAfternoon.closes + "까지", "/night"],
  ["토·일·공휴일", CLINIC.hours.weekend.closes + "까지", "/sunday"],
  ["의료진", CLINIC_PHYSICIAN_COUNT + "인 시간표", "/doctor#weekly-schedule"],
  ["무료주차", "3시간", "/contact#parking"],
];

export function PainLinks() {
  return <nav className={styles.pain} aria-label="통증 치료별 안내">
    <Link href="/pain/acute#acupuncture">침치료</Link>
    <Link href="/pain/acute#physical-therapy">물리치료</Link>
    <Link href="/pain/chuna">추나치료</Link>
    <Link href="/pain/pharmacopuncture">초음파 유도하 약침</Link>
  </nav>;
}

export default function Hero() {
  return <div className={styles.shell}>
    <section className={styles.hero}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>풍산역 2번 출구 도보 1분 <span>·</span> {CLINIC.building}</p>
        <h1>“이건 치료<br /><em>안 하셔도 됩니다”</em></h1>
        <p>필요한 치료만, 충분히 설명하고 안내해드립니다.</p>
        <div className={styles.actions}>
          <Link href="/contact#visit-date">오늘 진료시간 <span aria-hidden="true">→</span></Link>
          <Link href="/contact">오시는 길 <span aria-hidden="true">↗</span></Link>
          <a href="#treatment-guide">진료 선택 <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <RoomGallery />
    </section>
    <nav className={styles.hours} aria-label="진료시간과 방문 안내">
      {visitLinks.map(([label,value,href]) => <Link key={href} href={href}><span>{label}</span><b>{value}</b></Link>)}
    </nav>
    <CareSelector><PainLinks /></CareSelector>
    <nav className={styles.more} aria-label="다른 진료 안내">
      <Link href="/examination">초음파·혈액검사</Link>
      <Link href="/herbal/insurance">보험한약</Link>
      <Link href="/herbal/tonic">체질보약</Link>
      <Link href="/home-visit">방문진료</Link>
      <Link href="/herbs">오늘의 한약</Link>
    </nav>
  </div>;
}
