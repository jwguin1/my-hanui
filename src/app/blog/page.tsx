import { clinicDirectoryEntries } from "@/lib/clinic-patient-questions";
import { HOME_VISIT_FAQS } from "@/lib/home-visit";
import { PIGMENTATION_FAQS, TONING_FAQS } from "@/lib/skin-laser-care";
import { LIFTING_FAQS, HAIR_REMOVAL_FAQS } from "@/lib/skin-treatment";
import { PRICING_VISIT_FAQS } from "@/lib/visit-guide";
import { diseaseGuide } from "@/lib/disease-guides";
import { articleCareTopic, herbalQuestionAnchor, herbalTopic } from "@/lib/patient-care-topics";
import { parsePostFaq } from "@/lib/post-faq";
import { getResearchArticles, researchUrl, RESEARCH_CATEGORIES } from "@/lib/research";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog-local";
import { HERBAL_GUIDES, herbalPath } from "@/lib/herbal-guides";
import { postPath } from "@/lib/slug";
import { pageMetadata } from "@/lib/page-metadata";
import { buildGraph, itemListNode, pageId, ref } from "@/lib/schema";
import { FLAT_WART_FACE_SUMMARY } from "@/lib/pricing";
import { DIET_COST_ANSWER } from "@/lib/diet-questions";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import QuestionDirectory, { type QuestionEntry } from "@/components/QuestionDirectory";
import FocusGuides from "@/components/FocusGuides";
import { FOCUS_GUIDES, postFocus } from "@/lib/focus-guides";

const description = "두통·어지럼, 갱년기, 피로와 보약부터 통증·피부·소화불량까지, 환자가 자주 묻는 질문으로 일산한의원의 진료 과정과 비용, 방문 방법을 찾아보세요.";
export const metadata: Metadata = pageMetadata({ path: "/blog", title: "환자 질문 모음 | 증상·치료·비용 검색", description });

export default function BlogArchivePage() {
  const sharedLabels: Record<string, string> = { "통증·재활": "통증", "일산감비환": "다이어트", "피부·시술 선택": "미용" };
  const serviceQuestions = [
    { path: "/skin/pigmentation", label: "색소 착색 잡티 홍조 재생 레이저", group: "미용", faqs: PIGMENTATION_FAQS },
    { path: "/skin/toning", label: "롱펄스 제네시스 토닝", group: "미용", faqs: TONING_FAQS },
    { path: "/skin/lifting", label: "리프팅 초음파 고주파 슈링크 볼뉴머", group: "미용", faqs: LIFTING_FAQS },
    { path: "/skin/hair-removal", label: "얼굴 제모 수염 면도", group: "미용", faqs: HAIR_REMOVAL_FAQS },
    { path: "/pricing", label: "가격 비용 건강보험 추나 약침", group: "비용·방문 안내", faqs: PRICING_VISIT_FAQS },
  ];
  const directory: QuestionEntry[] = [
    { title:"점 한 개 빼는 데 얼마예요?", href:"/skin/spot#prices", group:"미용", description:FLAT_WART_FACE_SUMMARY, keywords:"하나 점빼기 점 제거 가격 비용 잡티" },
    { title:"감비환 한 상자 가격과 분량은요?", href:"/diet/program#prices", group:"다이어트", description:DIET_COST_ANSWER, keywords:"감비환 비용 노랑 핑크 대면 처방" },
    { title:"교통사고 대인 접수번호는 어떻게 받나요?", href:"/accident#arrival", group:"교통사고", description:"보험사에 한의원에서 진료받을 예정이라고 말씀하시고 대인 접수번호를 요청하세요. 오실 때 신분증을 챙겨 주세요.", keywords:"자동차보험 사고 접수번호 대인 사고 접수번호 준비물" },
    { title:"침과 물리치료만 받아도 되나요?", href:"/pain", group:"통증", description:"네. 침과 물리치료로 편해지면 다른 치료를 더하지 않아도 됩니다.", keywords:"침만 물리치료만 침치료" },
    {
      title: "추나치료는 언제 받고 비용은 얼마인가요?", group: "통증",
      description: "침을 맞고 나서도 고개가 잘 안 돌아가시나요? 단순추나와 복잡추나 비용에는 기본 진료비가 포함됩니다.",
      href: "/pain/chuna", keywords: "추나요법 체외충격파 허리디스크 목 통증 건강보험",
    },
    {
      title: "초음파 유도하 약침치료는 어떻게 하나요?", group: "통증",
      description: "원장님이 초음파 화면으로 바늘 끝을 보면서 약침을 놓습니다. 실제 시술 영상과 비용을 볼 수 있습니다.",
      href: "/pain/pharmacopuncture", keywords: "초음파 약침 소염약침 재생약침 PDRN 봉침 태반약침",
    },
    ...serviceQuestions.map(({ path, label, faqs, group }) => ({
      title: faqs[0].q, description: faqs[0].a, href: path + "#questions", group,
      keywords: [label, ...faqs.map(faq => faq.q)].join(" "),
    })),
    ...HOME_VISIT_FAQS.map(({ id, q, a }) => ({
      title: q, description: a, href: "/home-visit#question-" + id, group: "방문진료", keywords: "고양시 파주시 왕진 재택 방문진료",
    })),
    {
      title: "이마트 풍산점 어디로 들어가면 되나요?", description: "일산한의원은 이마트 풍산점 3층입니다. 주차장 입구와 한의원까지 오는 길을 사진으로 안내합니다.",
      href: "/contact#directions", group: "비용·방문 안내", keywords: "길찾기 주차 주소 풍산역 엘리베이터",
    },
    ...HERBAL_GUIDES.flatMap(guide => {
      const path = herbalPath(guide);
      const { group, keywords } = herbalTopic(guide);
      return [
        { title: guide.question, description: guide.summary, href: path, group, keywords: guide.title + " " + keywords },
        ...guide.faqs.map(({ q, a }) => ({
          title: q, description: a, href: path + "#" + herbalQuestionAnchor(q),
          group, keywords: guide.title + " " + keywords,
        })),
      ];
    }),
    ...getAllPosts().map(post => {
      const guide = diseaseGuide(post.category, post.slug);
      const focus = postFocus(post);
      const topic = articleCareTopic(post.slug);
      const group = topic?.group ?? (focus ? FOCUS_GUIDES[focus].label : guide ? sharedLabels[guide.group] ?? guide.group : "방문 안내·기타");
      return {
        title: post.title, description: post.description, href: postPath(post.category, post.slug), group,
        keywords: [topic?.keywords, guide?.keywords, ...post.tags, ...parsePostFaq(post.content).map(faq => faq.q)].filter(Boolean).join(" "),
      };
    }),
    ...clinicDirectoryEntries(),
    ...getResearchArticles().map(article => ({
      title: article.title, description: article.summary, href: researchUrl(article), group: "연구노트",
      keywords: [RESEARCH_CATEGORIES[article.category].label, article.question, ...article.tags.filter(tag => tag.toUpperCase() !== "IPL"), ...article.faq.map(faq => faq.question)].join(" "),
    })),
  ];
  const list = itemListNode("/blog", "post-list", "환자 질문과 진료 안내", directory.map(e => ({ url: new URL(e.href, "https://www.ilsanhan.com").href, name: e.title })));
  return <>
    <JsonLd graph={buildGraph({ path: "/blog", name: "환자 질문 모음 – 일산한의원", description, mainEntity: ref(pageId("/blog", "post-list")), nodes: [list] })} />
    <PageHeader badge="진료별 질문과 답" lead="무엇이 " accent="궁금하세요?" />
    <QuestionDirectory entries={directory} />
    <nav aria-label="지금 필요한 안내" className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-5 md:grid-cols-4">
      {[
        { href: "/contact#before-visit", title: "오늘 진료받고 싶어요", detail: "접수 마감·휴진일·주차" },
        { href: "/pain/chronic", title: "치료받아도 계속 아파요", detail: "기존 검사와 치료 경과" },
        { href: "/pricing", title: "비용부터 보고 싶어요", detail: "진료비·포함 항목·시간" },
        { href: "/aftercare", title: "치료 후 관리가 궁금해요", detail: "회복 관리·다음 진료" },
      ].map(item => <Link key={item.href} href={item.href} className="min-w-0 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><span className="block text-base font-semibold leading-7 text-ink">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.detail}</span></Link>)}
    </nav>
    <FocusGuides />
  </>;
}
