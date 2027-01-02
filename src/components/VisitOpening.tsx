import Image from "next/image";
import Link from "next/link";
import styles from "./Visit.module.css";

const openings = {
  skin: { label: "피부미용", title: "피부·레이저", image: "/images/clinic/laser-room.webp", alt: "일산한의원 피부 진료실의 레이저와 시술대", href: "/pricing#skin", action: "시술별 비용" },
  diet: { label: "다이어트", title: "일산감비환", image: "/images/hero/diet-hero-768.webp", alt: "노랑과 핑크 일산감비환", href: "#prices", action: "가격과 복용 기간" },
  accident: { label: "교통사고", title: "교통사고 후 뭘 챙겨 가야 하나요?", image: "/images/clinic/visit-entrance.webp", alt: "이마트 풍산점 3층 일산한의원 입구", href: "#accident-hours", action: "진료시간 · 보험 접수 질문" },
  pain: { label: "통증진료", title: "통증진료, 침부터 맞아도 될까요?", image: "/images/clinic/ultrasound-room.webp", alt: "통증 진료실의 초음파 장비와 치료대", href: "/pricing#pain", action: "치료별 비용" },
};

export default function VisitOpening({ type, children }: {type: keyof typeof openings; children: React.ReactNode}) {
  const item = openings[type];
  return <header className={styles.opening} data-visit={type}>
    <div>
      <small>일산한의원　/　{item.label}</small>
      <h1>{item.title}</h1>
      {children}
      <Link href={item.href}>{item.action} →</Link>
      {type === "pain" && <a href="#symptom-finder">아픈 부위로 찾기 ↓</a>}
    </div>
    {type !== "pain" && <div className={styles.cover + (type === "diet" ? " " + styles.diet : "")}>
      <Image unoptimized src={item.image} width={type==="diet"?768:1280} height={type==="diet"?768:type==="accident"?846:960} alt={item.alt} loading="eager" />
    </div>}
  </header>;
}
