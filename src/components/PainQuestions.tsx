import VisitOpening from "./VisitOpening";
import Image from "next/image";
import { CLINIC_PHOTOS } from "@/lib/clinic-photos";
import Link from "next/link";
import ConsultationActions from "@/components/ConsultationActions";
import { type LocalBlogPost, getAllPosts } from "@/lib/blog-local";
import suggestions from "@/lib/pain-related.json";
import { PAIN_GROUP_IDS, PAIN_GROUP_ORDER } from "@/lib/pain-groups";
import { postPath } from "@/lib/slug";
import { DOCTOR_SLUGS } from "@/lib/schema";
import PostContent from "./PostContent";

const groups = PAIN_GROUP_ORDER.filter(name => !["accident", "care", "daily", "jaw", "sleepcare", "treatment"].includes(PAIN_GROUP_IDS[name]));
const shared = "목디스크-등통증";
const label = (name: string) => name === "손목·손" ? "손목·손가락" : name === "목·팔저림" ? "목·팔 저림" : name;
const green = "font-semibold text-[#155449] underline underline-offset-4";
const regionLink = (name: string) => "/pain#" + PAIN_GROUP_IDS[name];

const options = [
  ["acupuncture", "침치료", "아픈 곳과 불편한 동작을 확인한 뒤 침을 놓습니다.", "/pain/acute#acupuncture"],
  ["ict", "물리치료", "침과 함께 받는 전기 물리치료입니다.", "/pain/acute#physical-therapy"],
  ["chuna", "추나치료", "손으로 움직임을 개선합니다.", "/pain/chuna"],
  ["ultrasound", "초음파 유도하 약침", "초음파로 바늘 끝을 보면서 약침을 놓습니다.", "/pain/pharmacopuncture"],
] as const;

export function PainTopics() {
  return <>
    <div className="flex flex-col">
    <figure className="order-last mx-auto my-8 grid w-full max-w-6xl items-center gap-5 px-5 md:grid-cols-2 md:gap-10">
      <Image src="/images/clinic/ultrasound-room.webp" width={1280} height={960} alt="일산한의원 통증 진료실의 추나 치료대와 초음파 검사 장비" loading="eager" unoptimized className="aspect-[1.8] w-full rounded-xl object-cover" />
      <figcaption className="break-keep">
        <h2 className="font-serif text-2xl font-semibold">추나와 약침은 언제 받나요?</h2>
        <p className="mt-3 leading-7 text-muted">침과 물리치료를 받고도 고개를 돌리거나 허리를 숙일 때 계속 아프면 원장님이 다시 진찰합니다. 추나나 약침이 필요한 경우에는 치료 방법과 비용부터 말씀드립니다.</p>
        <Link className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary" href="/pain/pharmacopuncture">초음파 약침 영상 보기 →</Link>
      </figcaption>
    </figure>
    <VisitOpening type="pain">
      <p>네. 담이 결리거나 허리를 삐끗했다면 침과 물리치료로 시작할 수 있습니다. 통증이 나아지면 다른 치료를 더하지 않아도 됩니다.</p>
    </VisitOpening>
    <nav aria-label="통증 치료별 안내" className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-3 gap-y-6 border-b border-line px-5 pb-9 md:grid-cols-4 md:gap-6">
      {options.map(([key, title, text, href]) => {
        const photo = CLINIC_PHOTOS[key];
        return <Link href={href} key={href} className="group flex flex-col break-keep">
          <Image src={key === "ultrasound" ? "/visit-media/ultrasound.webp" : photo.src} alt={key === "ultrasound" ? "치료 부위에 댄 초음파 탐촉자와 한의사의 손" : photo.alt} width={540} height={360} unoptimized className="aspect-square w-full rounded-lg object-cover"/>
          <span className="mt-3 block text-base font-semibold text-primary group-hover:underline md:text-lg">{title} <span aria-hidden="true">→</span></span>
          <p className="mt-1 text-sm leading-6 text-muted md:text-base">{text}</p>
          <span className="mt-auto inline-block pt-3 text-sm font-medium text-primary underline underline-offset-4">{key==="acupuncture" ? "침치료 과정" : key==="ict" ? "기본·추가 물리치료" : key==="chuna" ? "추나 비용과 과정" : "시술 영상과 비용"}</span>
        </Link>;
      })}
    </nav>
    </div>
    <section id="symptom-finder" className="mx-auto max-w-3xl scroll-mt-28 px-5 pt-7 md:pt-10">
    <p className="font-semibold text-[#32655b]">일산한의원 · 통증 Q&amp;A</p>
    <h2 className="mt-2 text-[28px] font-bold leading-tight text-ink sm:text-4xl">어디가 불편하세요?</h2>
    <nav aria-label="부위별 질문" className="mt-5 grid grid-cols-4 gap-1.5 rounded-2xl bg-[#eaf3ee] p-1.5">
      {groups.map(name => <a key={name} href={regionLink(name)} className="flex min-h-12 items-center justify-center rounded-xl bg-white px-1 text-center text-[clamp(14px,3.7vw,17px)] font-semibold leading-5 text-[#155449] hover:bg-[#155449] hover:text-white">
        {name.split("·")[0]}
      </a>)}
    </nav>
    <div className="mt-3 flex flex-wrap gap-x-5 text-[15px]">
      <a href="#hand" className={green+" py-2"}>손가락 통증</a>
      <a href="#care" className={green+" py-2"}>찜질과 치료 후 관리</a>
      <a href="#daily" className={green+" py-2"}>일과 운동</a>
      <a href="#jaw" className={green+" py-2"}>두통·턱관절</a>
      <a href="#sleepcare" className={green+" py-2"}>수면과 통증</a>
      <a href="#treatment" className={green+" py-2"}>검사와 치료</a>
      <a href="#accident" className={green+" py-2"}>교통사고</a>
      <a href="#pain-visit" className={green+" py-2"}>검사와 진료비</a>
    </div>
  </section></>;
}

export const painConsultation = "문자로 안내받은 다음 진료일에 달라진 점이나 여전히 불편한 점을 말씀해 주세요. 그전에 궁금한 점은 카카오톡으로 남겨 주세요. 진료시간에 담당 원장님과 상담하실 수 있도록 연결해 드릴게요.";

// 글별로 확인할 생활 동작이 다르면 부위별 안내보다 우선한다.
const questionProgress: Record<string, string> = {
  "허리디스크-수술안하고": "쉬지 않고 걷는 거리와 다리에 힘이 들어가는 정도가 어떻게 달라졌는지",
  "다리만-저릴때-허리디스크": "저림이 종아리까지인지 발끝까지인지, 앉을 때와 걸을 때 언제 심해지는지",
  "허리디스크-침치료-원리": "치료 뒤 다리가 다시 저리기까지 얼마나 걸렸고 어떤 자세에서 시작됐는지",
  "목통증-추나-약침": "뒤를 돌아볼 때 어느 쪽이 덜 돌아가는지, 팔이나 손까지 저린지",
  "어깨-약침-추나": "머리를 감을 때와 등 뒤로 손을 뻗을 때 어느 동작이 더 편해졌는지",
  "소염약침-재생약침-차이": "치료 전 가장 아팠던 동작이 얼마나 편해졌고 그 변화가 며칠 이어졌는지",
  "추나-체외충격파-같이": "치료 뒤 관절을 움직일 수 있는 범위와 힘을 쓸 때의 통증이 각각 어떻게 변했는지",
  "추나후-뻐근함": "뻐근함이 시작된 시간과 가볍게 걸은 뒤 불편이 줄었는지",
  "무릎-약침-추나": "계단을 내려갈 때와 의자에서 일어날 때 어느 쪽 무릎이 더 불편한지",
  "약침-맞은자리-붓기": "약침을 맞은 뒤 언제부터 부었고 붓는 범위가 어떻게 달라졌는지",
};

const progress: Record<string, string> = {
  neck: "고개를 돌릴 때의 불편과 손이 저린 시간이 달라졌는지",
  shoulder: "옷을 입을 때 팔이 어디까지 올라가는지, 자다가 어깨 때문에 깨는지",
  elbow: "컵을 들거나 수건을 짤 때 통증이 줄었는지",
  hand: "물건을 쥐는 힘이나 손가락이 저린 시간이 달라졌는지",
  back: "의자에서 일어날 때나 걸을 때 허리와 다리가 얼마나 편해졌는지",
  hip: "신발을 신거나 첫발을 내디딜 때 어떤 느낌인지",
  knee: "계단을 내려갈 때나 앉았다 일어설 때 무릎이 덜 아픈지",
  ankle: "평지를 걷거나 방향을 바꿀 때 발목이 얼마나 편한지",
  care: "치료한 부위의 통증이나 붓기가 어떻게 달라졌는지",
  daily: "일하거나 운동할 때 어떤 동작이 아직 불편한지",
  jaw: "입을 벌리거나 씹을 때의 불편, 두통이 생기는 시간이 달라졌는지",
  sleepcare: "밤에 통증 때문에 깨는 횟수와 아침 뻣뻣함이 줄었는지",
  treatment: "치료 전후에 같은 동작을 할 때 얼마나 편해졌는지",
};

export function PainCare({ group, slug = "" }: { group?: string; slug?: string }) {
  const id = group && PAIN_GROUP_IDS[group];
  const change = questionProgress[slug] ?? (id && progress[id]);
  const chuna = /추나|디스크|협착|척추|거북목|체외충격파|일반-침치료|물리치료/.test(slug);
  const injection = /약침|봉침|힘줄|초음파|염좌|일반-침치료|물리치료/.test(slug);
  return <aside id="pain-visit" className="mx-auto my-7 max-w-3xl scroll-mt-28 rounded-2xl bg-[#eff6f2] p-5 text-base leading-7 text-ink sm:p-7">
    <h2 className="text-xl font-bold">{group ? "다음 진료 때 알려주세요" : "처음 진료를 받으시나요?"}</h2>
    <p className="mt-2">{change
      ? change + " 진료받은 원장님께 말씀해 주세요."
      : "원장님이 직접 진찰하고 진단합니다. 필요한 경우 원내 초음파나 혈액검사를 하고, 추가 검사가 필요한지도 설명해 드립니다."}</p>
    <div className="my-2 flex flex-wrap gap-x-5">
      {(!group || chuna) && <Link href="/pain/chuna" className={green+" py-2"}>추나치료와 비용</Link>}
      {(!group || injection) && <Link href="/pain/pharmacopuncture" className={green+" py-2"}>초음파 유도하 약침치료와 비용</Link>}
      <Link href="/pain/acute#visit-guide" className={green+" py-2"}>침·물리치료 과정</Link>
      <Link href="/pricing#pain" className={green+" py-2"}>진료비 안내</Link>
      {!group && <Link href="/pain/chronic" className={green+" py-2"}>오래된 통증 진료</Link>}
      {id === "treatment" && <Link href="/examination" className={green+" py-2"}>원내 검사 안내</Link>}
    </div>
    <div className="mt-3 border-t border-line pt-3 text-[15px]">
      {group && <p><strong>다음 진료일</strong>　예약하신 분은 문자로 안내받은 날짜를 확인하세요.</p>}
      <p><strong>카카오톡 문의</strong>　진료시간에 담당 원장님과 상담을 연결해 드립니다.</p>
    </div>
    <ConsultationActions kakaoLabel="카카오톡으로 원장님 상담 요청" className="mt-3" />
  </aside>;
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
    {post.author && <p className="mt-5 text-sm text-muted">
      <Link href={DOCTOR_SLUGS[post.author] ? `/doctor#${DOCTOR_SLUGS[post.author]}` : "/doctor"} className={green}>작성 {post.author} 한의사</Link> · 작성일 <time dateTime={post.date}>{post.date}</time>
    </p>}
    {!urgent && <PainCare group={group} slug={post.slug} />}
    <h2 className="mt-10 text-xl font-bold">함께 보면 좋은 질문</h2>
    {related.map(p => <Link key={p.slug} href={postPath("pain",p.slug)} className="block border-b border-line py-4 text-[17px] font-medium hover:underline">{p.title} ›</Link>)}
    <Link className={green+" mt-5 inline-block py-2"} href="/pain">다른 부위 질문 보기</Link>
  </div>;
}
