import Link from "next/link";
import ConsultationActions from "@/components/ConsultationActions";
import { type LocalBlogPost, getAllPosts } from "@/lib/blog-local";
import suggestions from "@/lib/pain-related.json";
import { PAIN_GROUP_IDS, PAIN_GROUP_ORDER } from "@/lib/pain-groups";
import { PAIN_PRICES, PAIN_INSURANCE_NOTE, PHARMACOPUNCTURE_NOTE } from "@/lib/pricing";
import { postPath } from "@/lib/slug";
import PostContent from "./PostContent";

const groups = PAIN_GROUP_ORDER.filter(name => PAIN_GROUP_IDS[name] !== "accident");
const shared = "목디스크-등통증";
const label = (name: string) => name === "손목·손" ? "손목·손가락" : name === "목·팔저림" ? "목·팔 저림" : name;
const green = "font-semibold text-[#155449] underline underline-offset-4";
const regionLink = (name: string) => "/pain#" + PAIN_GROUP_IDS[name];

export function PainTopics() {
  return <section id="symptom-finder" className="mx-auto max-w-3xl scroll-mt-28 px-5 pt-7 md:pt-10">
    <p className="font-semibold text-[#32655b]">일산한의원 · 통증 Q&amp;A</p>
    <h1 className="mt-2 text-[28px] font-bold leading-tight text-ink sm:text-4xl">어디가 불편하세요?</h1>
    <nav aria-label="부위별 질문" className="mt-5 grid grid-cols-4 gap-1.5 rounded-2xl bg-[#eaf3ee] p-1.5">
      {groups.map(name => <a key={name} href={regionLink(name)} className="flex min-h-12 items-center justify-center rounded-xl bg-white px-1 text-center text-[clamp(14px,3.7vw,17px)] font-semibold leading-5 text-[#155449] hover:bg-[#155449] hover:text-white">
        {name.split("·")[0]}
      </a>)}
    </nav>
    <div className="mt-3 flex flex-wrap gap-x-5 text-[15px]">
      <a href="#hand" className={green+" py-2"}>손가락 통증</a>
      <a href="#accident" className={green+" py-2"}>교통사고</a>
      <a href="#pain-visit" className={green+" py-2"}>검사와 진료비</a>
    </div>
  </section>;
}

export function PainCare() {
  const p = PAIN_PRICES;
  const won = (n:number) => n.toLocaleString("ko-KR")+"원";
  return <div id="pain-visit" className="mx-auto my-7 max-w-3xl scroll-mt-28 rounded-2xl bg-[#eff6f2] p-5 text-base leading-7 text-ink sm:p-7">
    <h2 className="text-xl font-bold">일산한의원 진료 안내</h2>
    <p className="mt-3">먼저 평소 불편했던 동작을 무리 없는 범위에서 해 봅니다. 관절이 얼마나 움직이는지, 힘과 감각은 어떤지 살피는 이학적 검사예요. 초음파가 필요하면 아픈 곳을 화면에서 함께 보며 설명드립니다.</p>
    <details className="mt-3 border-t border-[#ceded7]">
      <summary className="cursor-pointer py-3 font-semibold">초음파가 괜찮아도 아플 수 있나요?</summary>
      <p>그럴 수 있어요. 힘과 감각에 이상이 없고 근육이 뭉쳐 아프다면 침과 물리치료로 시작할 수 있습니다. 여러 관절이 붓거나 아침마다 뻣뻣함이 오래가면 염증을 살피기 위해 원내에서 혈액검사를 하기도 해요.</p>
    </details>
    <details className="border-t border-[#ceded7]">
      <summary className="cursor-pointer py-3 font-semibold">잘 낫지 않으면 다음에는 뭘 하나요?</summary>
      <p>처음 힘들었던 동작을 다시 해 보고, 치료받은 뒤 얼마나 편했는지 여쭤봐요. 진찰과 초음파에서 확인한 부위가 일치하면 초음파로 바늘 끝을 보며 소염약침이나 재생약침(PDRN)을 놓기도 합니다.</p>
      <p className="mt-2">관절이 뻣뻣하면 추나와 체외충격파를 병행할 수 있어요. 근육 통증이 오래가면 가느다란 흡수성 실을 넣는 매선치료가 적합한지도 살펴봅니다. 일상생활이 편해졌다면 치료 간격을 늘리거나 마무리할 수 있어요.</p>
      <p className="mt-2">침·약침·매선 후에는 멍이나 통증이 생길 수 있고 감염이나 알레르기 반응이 나타날 수 있습니다. 복용 중인 약이나 알레르기가 있다면 치료 전에 알려 주세요.</p>
    </details>
    <details className="border-y border-[#ceded7]">
      <summary className="cursor-pointer py-3 font-semibold">추나와 약침은 얼마인가요?</summary>
      <p>건강보험 진료를 중심으로 치료합니다. 추나치료와 함께 받는 체외충격파는 비용을 따로 받지 않습니다.</p>
      <dl className="my-3">
        {[["단순추나",p.simpleChuna],["복잡추나",p.complexChuna],["소염약침·봉침 각",p.dextrose],["재생약침(PDRN)·태반약침 각",p.pdrn]].map(([s,n])=>
          <div key={s} className="flex justify-between gap-3 border-t border-[#ceded7] py-2"><dt>{s}</dt><dd className="shrink-0 font-semibold">{won(Number(n))}</dd></div>)}
      </dl>
      <p className="text-sm leading-6">추나는 {PAIN_INSURANCE_NOTE} 약침은 {PHARMACOPUNCTURE_NOTE}</p>
    </details>
    <div className="flex flex-wrap gap-x-5">
      <Link href="/pricing#pain" className={green+" py-3"}>진료비 안내</Link>
      <Link href="/pain/acute#visit-guide" className={green+" py-3"}>처음 오시는 분</Link>
      <Link href="/pain/chronic" className={green+" py-3"}>오래된 통증 진료</Link>
    </div>
    <ConsultationActions kakaoLabel="일산한의원 카톡 상담" className="mt-2" />
  </div>;
}

export function PainQuestion({post, group}: {post: LocalBlogPost; group: string}) {
  const neighbors = suggestions[post.slug as keyof typeof suggestions] ?? [];
  const related = getAllPosts("pain").filter(p => neighbors.includes(p.slug));
  const urgent = ["손에-힘이-빠질때","다리힘-발끝이-끌릴때"].includes(post.slug);
  return <div className="mx-auto max-w-3xl px-5 pb-16 pt-6 text-ink [word-break:keep-all] [overflow-wrap:anywhere]">
    <Link href={regionLink(group)} className={green+" inline-block py-2"}>‹ {label(group)} 질문 모두 보기</Link>
    {post.slug===shared && <Link className={green+" ml-4 inline-block py-2"} href="/pain#shoulder">어깨 질문 보기</Link>}
    <h1 className="mt-3 text-[clamp(25px,4vw,36px)] font-bold leading-[1.4] tracking-tight">{post.title}</h1>
    <article className="mt-5 text-[17px] leading-[1.85] [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#155449] [&_p]:mt-3 [&>p:first-child]:text-[19px] [&>p:first-child]:font-semibold [&>p:first-child]:text-[#155449] [&_a]:font-semibold [&_a]:text-[#155449] [&_a]:underline [&_a]:underline-offset-4 [&_ol]:ml-6 [&_ol]:list-decimal [&_blockquote]:mt-6 [&_blockquote]:rounded-xl [&_blockquote]:bg-orange-50 [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:text-base [&_blockquote]:text-orange-950 [&_blockquote_p]:!mt-0">
      <PostContent markdown={post.content} headingAnchors />
    </article>
    {!urgent && <PainCare/>}
    <h2 className="mt-10 text-xl font-bold">함께 보면 좋은 질문</h2>
    {related.map(p => <Link key={p.slug} href={postPath("pain",p.slug)} className="block border-b border-line py-4 text-[17px] font-medium hover:underline">{p.title} ›</Link>)}
    <Link className={green+" mt-5 inline-block py-2"} href="/pain">다른 부위 질문 보기</Link>
  </div>;
}
