"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./Visit.module.css";

const slides = [
  { src: "/images/hero/doctor-seven-natural-hero.jpg", label: "일산한의원 의료진", alt: "일산한의원 한의사 7명 단체사진", width: 1080, height: 1080, position: "50% top" },
  { src: "/images/clinic/visit-entrance.webp", label: "이마트 풍산점 3층 입구", alt: "일산한의원 간판과 출입문", width: 1280, height: 846, position: "50% top" },
  { src: "/images/clinic/therapy-hall.webp", label: "물리치료실", alt: "물침대와 안마의자가 놓인 물리치료실", width: 1280, height: 960 },
  { src: "/images/clinic/laser-room.webp", label: "피부 진료실", alt: "피부 레이저 장비와 시술대", width: 1280, height: 960 },
  { src: "/images/clinic/ultrasound-room.webp", label: "통증 진료실", alt: "초음파 검사 장비와 추나 치료대", width: 1280, height: 960 },
];

export function RoomGallery() {
  const [active, setActive] = useState(0);
  const { src, label, alt, width, height, position } = slides[active];
  function move(by: number) {
    setActive(i => (i + by + slides.length) % slides.length);
  }
  return <figure className={styles.gallery} aria-label="일산한의원 둘러보기">
    <Image src={src} alt={alt} width={width} height={height} style={{ objectPosition: position }} unoptimized loading="eager" fetchPriority="high" />
    <figcaption>
      <span aria-live="polite"><small>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</small>{label}</span>
      <div>
        <button type="button" aria-label="이전 사진" onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="다음 사진" onClick={() => move(1)}>→</button>
      </div>
    </figcaption>
  </figure>;
}

const visits = [
  { name: "피부미용", image: "/images/clinic/laser-room.webp", href: "/skin", cost: "/pricing#skin", price: "시술별 비용",
    title: "얼굴에 오돌토돌한 게 생겼어요. 뭘 예약해야 하나요?",
    body: "시술 이름은 모르셔도 됩니다. 카카오톡에 ‘눈가에 오돌토돌한 게 생겼어요’라고 적고 오실 날짜와 시간을 알려주세요." },
  { name: "다이어트", image: "/images/hero/diet-hero-768.webp", href: "/diet/program", cost: "/diet/program#prices", price: "감비환 가격",
    title: "감비환 한 상자는 얼마나 먹나요?",
    body: "하루 한 포씩 드시면 100일, 두 포씩 드시면 50일 분량입니다. 처음 오시면 식사 시간과 수면 습관, 드시는 약을 여쭤보고 복용량을 정합니다." },
  { name: "교통사고", image: "/images/clinic/reception.webp", href: "/accident", cost: "/accident#arrival", price: "자동차보험·비용",
    title: "보험사에 사고 접수를 했어요. 뭘 가져가면 되나요?",
    body: "신분증을 챙겨 오세요. 데스크에 보험사 이름과 대인 사고 접수번호를 알려주시면 보험사에서 부담하는 치료비 범위를 확인해 드립니다." },
  { name: "통증진료", image: "/images/clinic/ultrasound-room.webp", href: "/pain", cost: "/pricing#pain", price: "치료별 비용",
    title: "침이랑 물리치료만 받아도 되나요?",
    body: "네. 침과 물리치료로 편해지면 다른 치료를 더하지 않아도 됩니다. 움직일 때 계속 아프면 원장님이 다시 진찰하고 추나나 약침이 필요한지 설명해 드립니다." },
];

export function CareShortcuts() {
  return <nav aria-label="진료별 질문과 비용" className={styles.shortcuts}>
    {visits.map(({ name, href }, i) => <a key={href} href={href} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const field = document.getElementById("field-" + i);
      if (!field) return;
      event.preventDefault();
      field.click();
      field.focus({preventScroll: true});
      requestAnimationFrame(() => {
        const answer = document.getElementById("answer-" + i);
        const top = document.getElementById("treatment-guide");
        if (!answer || !top) return;
        const space = document.querySelector("[data-mobile-consultation]")?.getBoundingClientRect().height || 0;
        const y = Math.max(top.getBoundingClientRect().top - 84, Math.min(
          field.getBoundingClientRect().top - 102, answer.getBoundingClientRect().bottom - innerHeight + space + 18));
        window.scrollBy({top:y,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      });
    }}>{name}<span aria-hidden="true">↓</span></a>)}
  </nav>;
}

export function CareSelector({ children }: { children: React.ReactNode }) {
  const [choice, setChoice] = useState(0);
  function choose(index: number) {
    setChoice(index);
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    requestAnimationFrame(() => {
      const panel = document.getElementById("answer-" + index);
      if (!panel || panel.hidden) return;
      const bounds = panel.getBoundingClientRect();
      const bar = document.querySelector("[data-mobile-consultation]");
      const bottom = bar?.getBoundingClientRect().top || window.innerHeight;
      const delta = Math.min(bounds.bottom + 12 - bottom, bounds.top - 104);
      if (delta > 0) window.scrollBy({ top: delta, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }
  return <section id="treatment-guide" className={styles.selector} aria-labelledby="care-title">
    <div className={styles.heading}>
      <h2 id="care-title">어떤 진료를 찾으세요?</h2>
      <Link href="/treatment">전체 진료 보기 <span aria-hidden="true">↗</span></Link>
    </div>
    <div className={styles.panels}>
      {visits.map((v, i) => <button key={v.href} type="button" aria-expanded={choice === i} aria-disabled={choice === i}
        id={"field-"+i} aria-controls={"answer-"+i} onClick={() => choose(i)}>
        <Image src={v.image} alt="" width={i===1?768:960} height={i===1?768:i===2?640:720} unoptimized />
        <small aria-hidden="true">0{i+1}</small>
        <strong>{v.name}</strong>
        <span aria-hidden="true">{choice === i ? "−" : "+"}</span>
      </button>)}
    </div>
    <div aria-live="polite">
      {visits.map((v,i) => <div role="region" aria-labelledby={"field-"+i} key={v.href} hidden={choice !== i} id={"answer-"+i}>
        <div className={styles.answer}>
          <div><h3>{v.title}</h3><p>{v.body}</p></div>
          <div><Link href={v.href}>{i===3?"아픈 곳으로 찾기":v.name+" 안내"} <span aria-hidden="true">→</span></Link><Link href={v.cost}>{v.price} <span aria-hidden="true">→</span></Link></div>
        </div>
        {i === 3 && children}
      </div>)}
    </div>
    <noscript><nav>{visits.map(v => <a key={v.href} href={v.href}>{v.name}　</a>)}</nav></noscript>
  </section>;
}
