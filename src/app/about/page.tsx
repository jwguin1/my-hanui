import Image from "next/image";
import { ClinicPhotoGallery } from "@/components/ClinicPhoto";
import ClinicClip from "@/components/ClinicClip";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { CAROUSEL_TARGETS } from "@/lib/carousel-targets";
import JsonLd from "@/components/JsonLd";
import { buildGraph } from "@/lib/schema";

import { CLINIC } from "@/lib/clinic";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: CAROUSEL_TARGETS.about.title,
  description:
    "이마트 풍산점 3층 일산한의원의 접수대와 치료실을 둘러보세요. 건강보험 진료, 원내 초음파와 혈액검사, 진료비를 안내합니다.",
  ogDescription:
    "건강보험 우선 진료, 근골격계 초음파 진단, 비수술 치료. 고양시 일산 이마트 풍산점 3층.",
});

const graph = buildGraph({
  path: "/about",
  name: `${CAROUSEL_TARGETS.about.title} | 일산한의원`,
  description:
    "이마트 풍산점 3층 일산한의원의 접수대와 치료실을 둘러보세요. 건강보험 진료, 원내 초음파와 혈액검사, 진료비를 안내합니다.",
  image: CAROUSEL_TARGETS.about.hero.src,
});

export default function AboutPage() {
  return <>
    <JsonLd graph={graph} />
    <header className="mx-auto max-w-6xl px-5 pb-4 pt-10 sm:px-8 sm:pt-16">
      <p className="text-sm font-semibold text-primary">풍산역 2번 출구　/　이마트 풍산점 3층</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-ink">일산한의원</h1>
      <nav className="my-5 flex flex-wrap gap-x-6 text-base font-semibold text-primary">
        <Link className="py-3" href="/doctor#weekly-schedule">의료진 7인 시간표 →</Link>
        <Link className="py-3" href="/contact#parking">오시는 길과 주차 →</Link>
      </nav>
      <Image src={CAROUSEL_TARGETS.about.hero.src} alt={CAROUSEL_TARGETS.about.hero.alt} width={1280} height={960}
        unoptimized loading="eager" className="aspect-[1.55] w-full rounded-xl object-cover object-[center_65%] sm:aspect-[2.55]" />
    </header>
    <ClinicPhotoGallery photos={["entrance", "reception", "room"]} title="입구에서 치료실까지" id="spaces" />
    <section className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-14 md:px-8">
        <div className="break-keep text-base leading-8 text-ink">
          <h2 className="font-serif text-2xl font-semibold leading-relaxed">“오늘은 침하고 물리치료만 받아도 되나요?”</h2>
          <p className="mt-4">네. 침과 물리치료로 좋아지셨다면 다른 치료를 더하지 않아도 됩니다. 건강보험이 적용되는 진료부터 설명드립니다.</p>
          <p className="mt-3">여전히 불편한 동작이 있다면 원장님이 다시 진찰합니다. 추나나 약침이 필요하면 이유와 비용을 먼저 말씀드립니다.</p>
          <Link href="/pricing#pain" className="mt-3 inline-block py-2 font-semibold text-primary">진료비와 소요 시간 →</Link>
        </div>
        <ClinicClip name="rooms" />
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-14 md:px-8">
      <Image src="/images/clinic/ultrasound-room.webp" width={768} height={576} alt="원내 초음파 진료실" className="rounded-xl"/>
      <div className="break-keep leading-8">
        <h2 className="font-serif text-2xl font-semibold">어깨가 아프면 어떤 검사를 하나요?</h2>
        <p className="mt-4">팔을 앞이나 옆으로 들어 보세요. 어느 쪽이 더 아픈지, 힘은 잘 들어가는지 진찰합니다. 필요하면 팔을 움직이면서 초음파로 힘줄을 봅니다.</p>
        <p className="mt-3">한의원에는 근골격계 초음파 장비 {CLINIC.ultrasound.count}대와 혈액검사 장비가 있습니다.</p>
        <details className="mt-3 text-sm text-muted"><summary className="cursor-pointer py-2">초음파 장비 정보</summary>{CLINIC.ultrasound.detail}</details>
        <Link className="block py-2 font-semibold text-primary" href="/examination">검사와 준비사항 →</Link>
        <Link className="block py-2 font-semibold text-primary" href="/media#academic-activity">의료진의 어깨 통증 강연과 한방내과 연구 →</Link>
      </div>
    </section>
  </>;
}
