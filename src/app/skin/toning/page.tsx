import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SkinTreatmentLayout, { SkinSection, SkinFaq } from "@/components/SkinTreatmentLayout";
import { pageMetadata } from "@/lib/page-metadata";
import { buildGraph, faqEntities } from "@/lib/schema";
import { TONING_FAQS } from "@/lib/skin-laser-care";
import { GENESIS_TONING, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, TONING_SESSION, painWon } from "@/lib/pricing";
import { postPath } from "@/lib/slug";

const price = painWon(GENESIS_TONING.price);
const description = `일산한의원 ${GENESIS_TONING.name}. 노블린 1064nm, ${TONING_SESSION} ${price}. ${SKIN_LASER_AFTERCARE} 포함.`;
export const metadata = pageMetadata({
  path: "/skin/toning",
  title: `일산 ${GENESIS_TONING.name} | ${TONING_SESSION} ${price}`,
  description,
  routeOgImage: true,
});

const guides = [
  ["제네시스토닝-효과", "제네시스 토닝과 피부결 관리"],
  ["제네시스-피부장벽-민감피부", "민감한 피부의 레이저 상담"],
  ["토닝후-색소침착-딱지", "토닝 후 세안·보습·자외선 관리"],
] as const;

export default function ToningPage() {
  return <>
    <JsonLd graph={buildGraph({ path: "/skin/toning", name: `${GENESIS_TONING.name} – 일산한의원`, description, image: "/images/devices/nobleen.jpg", faq: faqEntities(TONING_FAQS) })} />
    <SkinTreatmentLayout kind="toning" title={GENESIS_TONING.name} description={`노블린 1064nm 롱펄스 레이저로 얼굴 전반의 피부결을 관리합니다. ${TONING_SESSION}, ${SKIN_LASER_AFTERCARE} 포함.`}>
      <SkinSection id="prices" title="제네시스 토닝 비용과 구성">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h3 className="text-xl font-bold text-ink">{GENESIS_TONING.name}</h3>
          <p className="mt-3 text-3xl font-bold text-primary">{price}<span className="ml-2 text-base font-normal">/ {TONING_SESSION}</span></p>
          <p className="mt-3 font-semibold text-ink">{SKIN_LASER_AFTERCARE} 포함</p>
          <p className="mt-2 text-sm">비급여 · 부가세 포함</p>
        </div>
      </SkinSection>
      <SkinSection id="shots" title="토닝 한 번에 몇 샷을 받나요?">
        <p>{TONING_SESSION}을 얼굴에 고르게 조사하며 피부 반응에 맞춰 강도를 조절합니다.</p>
        <p>갈색 반점이나 붉은 부위가 고민이라면 <Link href="/skin/pigmentation#prices" className="font-semibold text-primary underline underline-offset-4">{PIGMENTATION_PRICES.facePackage}</Link>의 범위와 비용을 확인하세요.</p>
      </SkinSection>
      <SkinSection id="questions" title="토닝을 받기 전 궁금한 질문"><SkinFaq items={TONING_FAQS} /></SkinSection>
      <SkinSection id="guides" title="제네시스 토닝과 시술 후 관리">
        <nav className="grid gap-3">{guides.map(([slug, title]) => (
          <Link key={slug} href={postPath("skin", slug)} className="rounded-xl border border-line bg-white p-5 font-semibold text-primary">{title} →</Link>
        ))}</nav>
      </SkinSection>
      <p className="py-5 text-sm text-muted">장비 안내 <a href="https://www.finemecglobal.net/products/sub01.html" className="underline">화인엠이씨 노블린</a></p>
    </SkinTreatmentLayout>
  </>;
}
