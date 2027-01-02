import { HAIR_REMOVAL_PRICES, SKIN_CARE_INCLUDED, painWon } from "@/lib/pricing";
import JsonLd from "@/components/JsonLd";
import SkinTreatmentLayout, { SkinSection, SkinFaq } from "@/components/SkinTreatmentLayout";
import { HairRemovalPrices } from "@/components/SkinPrices";
import { pageMetadata } from "@/lib/page-metadata";
import { buildGraph, faqEntities } from "@/lib/schema";
import { HAIR_REMOVAL_FAQS } from "@/lib/skin-treatment";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog-local";
import { HAIR_REMOVAL_SLUGS } from "@/lib/skin-guides";
import { postPath } from "@/lib/slug";
const description = "일산한의원 엘리멘트 TL 남녀 공통 얼굴 레이저 제모. 인중＋앞턱·얼굴전체, 기본·케어 포함 가격과 1회·5회·1년 무제한 구성, 면도·간격·시술 후 관리 질문을 안내합니다.";
export const metadata = pageMetadata({path:"/skin/hair-removal",title:"일산 얼굴·수염 제모 | 엘리멘트 TL 가격·횟수·관리",description,routeOgImage:true});
export default function HairRemovalPage(){return <><JsonLd graph={buildGraph({path:"/skin/hair-removal",name:"얼굴·수염 레이저 제모 – 일산한의원",description,faq:faqEntities([...HAIR_REMOVAL_FAQS])})}/><SkinTreatmentLayout kind="hair-removal" title="얼굴·수염 레이저 제모" description="인중과 앞턱만 제모할까요, 얼굴 전체를 할까요? 남녀 모두 같은 가격으로 엘리멘트 TL 레이저를 사용합니다.">
  <SkinSection id="overview" title="인중·앞턱과 얼굴 전체의 차이">
    <div className="grid grid-cols-2 gap-3">
      {[false,true].map(full => {
        const rows = HAIR_REMOVAL_PRICES.filter(row => row.area === (full ? "얼굴전체" : "인중＋앞턱"));
        return <div key={rows[0].area} className="rounded-xl bg-surface p-3 sm:p-6">
          <svg aria-hidden="true" viewBox="0 0 120 130" className="mx-auto mb-2 w-24">
            <path d="M20 46C18 6 102 6 100 46L97 81Q91 105 60 117Q29 105 23 81Z" fill="#fbefe4" stroke="#87614b" strokeWidth="1.5"/>
            <path d={full?"M21 47H99L96 81Q90 104 60 116Q30 104 24 81Z":"M41 78Q60 74 79 78L79 86H41ZM39 99H81Q73 112 60 114Q47 112 39 99Z"} fill="#e6ac80"/>
            <path d="M31 57Q39 52 47 57M73 57Q81 52 89 57M60 60L57 71L62 72M50 90Q60 94 70 90" fill="none" stroke="#80543c" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <h3 className="text-center text-lg font-bold text-ink">{full?"얼굴 전체":"인중과 앞턱"}</h3>
          <p className="my-3 text-center text-sm">{full?"이마를 제외한 얼굴":"인중과 턱 앞부분"}</p>
          {rows.map(row => <p key={row.option} className="flex flex-wrap justify-between gap-x-2 border-t border-line py-2 text-sm">{row.option} 1회 <strong>{painWon(row.single)}</strong></p>)}
        </div>;
      })}
    </div>
    <p>케어를 선택하시면 {SKIN_CARE_INCLUDED}입니다. 실제 제모 부위는 진료 때 확인합니다.</p>
    <p>일산한의원에서는 엘리멘트 TL을 사용합니다. 원장님이 털의 굵기와 밀도, 피부색을 보고 레이저 강도를 정합니다.</p>
  </SkinSection>
  <SkinSection id="prices" title="부위와 케어를 선택하세요"><HairRemovalPrices/></SkinSection>
  <SkinSection id="visit" title="예약 전, 이 세 가지만 준비하세요">
    <ol className="space-y-5">{[["01 · 면도로 정리하기","보통 전날 부드럽게 면도하고 방문합니다. 시술 전 4주 동안 털을 뽑는 왁싱·족집게 대신 면도를 이용해 주세요."],["02 · 피부 상태 알려주기","최근 태닝·피부 트러블·복용약·이전 레이저 시술을 알려주세요. 피부색과 털의 상태를 함께 보고 시술 범위를 정합니다."],["03 · 다음 일정 계획하기","최소 4주 간격으로 방문합니다. 시술 후에는 보습·자외선 차단을 챙기고 피부가 진정되는 동안 강한 마찰을 줄여주세요."]].map(([t,d])=><li key={t} className="border-l-2 border-[#ddc5cd] pl-5"><h3 className="font-bold text-ink">{t}</h3><p className="mt-2">{d}</p></li>)}</ol>
  </SkinSection>
  <SkinSection id="questions" title="얼굴 제모 전에 궁금한 질문"><SkinFaq items={HAIR_REMOVAL_FAQS}/></SkinSection>
  <SkinSection id="guides" title="제모를 처음 알아보신다면, 이 세 편부터">
    <div className="grid gap-3">{HAIR_REMOVAL_SLUGS.flatMap(slug => { const p = getAllPosts("skin").find(p => p.slug === slug); return p ? [<Link key={p.slug} href={postPath("skin", p.slug)} className="rounded-xl border border-line bg-white p-5"><h3 className="font-bold text-primary">{p.title} →</h3><p className="mt-2 text-base text-muted">{p.description}</p></Link>] : []; })}</div>
    <a href="https://research.ilsanhan.com/category/skin" className="inline-block py-3 font-semibold text-primary underline underline-offset-4">피부·미용 연구노트도 살펴보기 →</a>
  </SkinSection>
</SkinTreatmentLayout></>}
