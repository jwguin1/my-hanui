import { Fragment } from "react";
import Image from "next/image";
import { PainCare, PainTopics } from "./PainQuestions";
import { FocusReadings } from "@/components/FocusGuides";
import { GENESIS_TONING, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, TONING_SESSION, painWon } from "@/lib/pricing";
import MobileConsultationBar from "@/components/MobileConsultationBar";
import { CONSULTATION_GUIDE_SLUGS } from "@/lib/regional-guides";
import Link from "next/link";
import DietVisitNotice from "@/components/DietVisitNotice";
import DietQuestionGuide from "@/components/DietQuestionGuide";
import { DIET_QUESTIONS } from "@/lib/diet-questions";
import {
  CATEGORY_DESCRIPTION,
  CATEGORY_LABEL,
  type Category,
  getAllPosts,
  toISO8601KST,
} from "@/lib/blog-local";
import SectionReveal from "@/components/SectionReveal";
import PageHeroBanner from "@/components/PageHeroBanner";
import PageHeader from "@/components/ui/PageHeader";
import SectionBadge from "@/components/ui/SectionBadge";
import { Microscope } from "@/components/ui/icons";
import { CATEGORY_META } from "@/lib/categories";
import { postImagePath } from "@/lib/og-image";
import { postPath } from "@/lib/slug";
import {
  PAIN_GROUP_HUB,
  PAIN_GROUP_IDS,
  PAIN_GROUP_ORDER,
  PAIN_GROUP_POSTS,
  painGroupSlugs,
} from "@/lib/pain-groups";
import JsonLd from "@/components/JsonLd";
import { PIGMENTATION_GROUPS, SKIN_GUIDE_SLUGS, PIGMENTATION_PATH, LIFTING_PATH, LIFTING_SLUGS, HAIR_REMOVAL_PATH, HAIR_REMOVAL_SLUGS } from "@/lib/skin-guides";
import {
  articleStub,
  buildGraph,
  itemListNode,
  pageId,
  physicianStubs,
  ref,
} from "@/lib/schema";

const SITE_URL = "https://www.ilsanhan.com";

/**
 * 글이 0편인 카테고리에서 대신 보낼 곳.
 * 각 카테고리마다 **실제로 존재하는 진료 안내 페이지**가 하나씩 있다.
 */
const EMPTY_STATE_LINKS: Record<
  Category,
  { href: string; title: string; blurb: string }
> = {
  pain: {
    href: "/pain/chronic",
    title: "만성 통증 치료 안내",
    blurb: "석회성 건염 · 오십견 · 디스크. 비용까지 공개했습니다.",
  },
  diet: {
    href: "/diet/program",
    title: "일산감비환 처방 안내",
    blurb: "한 상자 분량, 복용 시간, 약을 드신 뒤 불편할 때",
  },
  skin: {
    href: "/skin/spot",
    title: "점 · 편평사마귀 · 쥐젖 제거 안내",
    blurb: "얼굴과 목의 시술비, 레이저 시술 후 관리",
  },
  autonomic: {
    href: "/autonomic/care",
    title: "이명 · 어지럼 · 두통 치료 안내",
    blurb: "증상이 시작된 시점과 불편한 상황에 따라 진료합니다.",
  },
};

function toAbsoluteUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
  } catch {
    return "";
  }
}

export default function CategoryListPage({ category }: { category: Category }) {
  const GroupWrapper = category === "pain" ? Fragment : SectionReveal;
  const label = CATEGORY_LABEL[category];
  const description = CATEGORY_DESCRIPTION[category];
  const all = getAllPosts(category);

  /* /pain 은 날짜순이 아니라 부위 그룹 순서로 늘어놓는다.
     ItemList 도 같은 순서를 따른다 — 화면과 스키마가 갈리면 안 된다.
     배열에 없는 글은 뒤에 그대로 붙인다. 조용히 사라지게 두지 않는다. */
  const posts =
    category === "pain" || category === "skin"
      ? (() => {
          const order = category === "skin" ? SKIN_GUIDE_SLUGS : painGroupSlugs();
          const rank = new Map(order.map((slug, i) => [slug, i]));
          return [...all].sort(
            (a, b) =>
              (rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
              (rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER)
          );
        })()
      : all;

  /* 그룹 렌더용 — 슬러그를 실제 글로 바꾸고, 없는 슬러그는 버린다.
     (배열에만 있고 글이 없는 경우는 검증기가 FAIL 로 잡는다) */
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const groups =
    category === "pain"
      ? PAIN_GROUP_ORDER.map((name) => ({
          name,
          hub: PAIN_GROUP_HUB[name],
          items: (PAIN_GROUP_POSTS[name] ?? [])
            .map((slug) => bySlug.get(slug))
            .filter((post) => post !== undefined),
        })).filter((g) => g.items.length > 0)
      : category === "skin" ? [
          ...PIGMENTATION_GROUPS.map((g) => ({ name: g.name, hub: { href: `${PIGMENTATION_PATH}#${g.id}`, label: "색소·홍조·재생치료 안내" }, items: g.slugs.flatMap((slug) => { const post = bySlug.get(slug); return post ? [post] : []; }) })),
          { name: "슈링크·볼뉴머 리프팅", hub: { href: LIFTING_PATH, label: "리프팅 안내" }, items: LIFTING_SLUGS.flatMap((slug) => { const post = bySlug.get(slug); return post ? [post] : []; }) },
          { name: "얼굴·수염 제모", hub: { href: HAIR_REMOVAL_PATH, label: "제모 안내" }, items: HAIR_REMOVAL_SLUGS.flatMap((slug) => { const post = bySlug.get(slug); return post ? [post] : []; }) },
          { name: "피부 고민과 치료 선택", hub: { href: "/skin/questions", label: "고민별 질문 모음" }, items: posts.filter(p => CONSULTATION_GUIDE_SLUGS.includes(p.slug)) },
          { name: "점·편평사마귀·쥐젖·비립종과 시술 후 관리", hub: { href: "/skin/spot", label: "잡티 제거 안내" }, items: posts.filter((p) => !SKIN_GUIDE_SLUGS.includes(p.slug)) },
        ].filter((g) => g.items.length > 0) : [];

  const path = `/${category}`;
  const listNode = itemListNode(path, "post-list", `일산한의원 ${label}`, posts.map((post) => {
    // 파생 OG(1200x630) → 원본 썸네일 → 카테고리 대표 OG 순으로 폴백
    const image = toAbsoluteUrl(
      // 폴더 키는 파일 ID, URL 은 슬러그 — 둘을 섞지 않는다
      postImagePath(post.id, post.thumbnail, CATEGORY_META[category].ogImage)
    );
    const href = postPath(category, post.slug);
    return {
      url: `${SITE_URL}${href}`,
      name: post.title,
      image,
      // 각 글의 정식 정의는 상세 페이지에 있다 — 여기는 교차 페이지 스텁
      item: articleStub({
        path: href,
        headline: post.title,
        description: post.description,
        datePublished: toISO8601KST(post.date),
        dateModified: toISO8601KST(post.updated ?? post.date),
        image,
        author: post.author,
      }),
    };
  }));

  const graph = buildGraph({
    path,
    name: `${label} | 일산한의원`,
    description,
    image: CATEGORY_META[category].ogImage,
    mainEntity: posts.length > 0 ? ref(pageId(path, "post-list")) : undefined,
    nodes:
      posts.length > 0
        ? // 목록 카드의 author 참조가 끊기지 않도록 Physician 스텁을 함께 싣는다
          [listNode, ...physicianStubs(posts.map((p) => p.author)),
            ...(category === "diet" ? [itemListNode(path, "patient-questions", "일산감비환 복용 질문", DIET_QUESTIONS.map(question => ({ url: `${SITE_URL}${question.href}`, name: question.title })))] : []),
          ]
        : [],
  });

  return (
    <>
      <JsonLd graph={graph} />
      {category === "skin" && <nav aria-label="피부 고민별 질문" className="mx-auto max-w-5xl px-6 pt-8"><Link href="/skin/questions" className="block rounded-xl border border-line bg-surface p-5 font-semibold text-primary">내 고민에 맞는 피부 진료·질문 찾아보기 →</Link></nav>}
      {/* 통증은 증상별 진료 안내와 환자 질문을 함께 제공한다. */}
      {category === "pain" ? <PainTopics /> : <PageHeader
        badge={category === "diet" ? "일산한의원 · 감비환 안내" : "의학정보"}
        icon={<Microscope size={15} />}
        lead={label}
        subtitle={category === "diet" ? "복용 질문" : undefined}
        description={category === "diet" ? "감비환은 한의원에 오셔서 진료를 받으신 후 처방받으실 수 있습니다." : category === "autonomic" ? "수면이나 소화, 어지럼 때문에 불편하신가요?" : description}
      />}

      {category === "diet" && <div className="mx-auto max-w-3xl px-5 pt-5">
        <nav className="flex flex-wrap gap-x-6 font-semibold text-primary"><Link className="py-3" href="/diet/program#prices">한 상자 가격과 분량 →</Link><a className="py-3" href="#diet-questions-title">복용 질문 보기 ↓</a></nav>
        <details><summary className="cursor-pointer py-3 text-sm text-muted">비대면 진료 종료 공지</summary><DietVisitNotice /></details>
      </div>}
      {category === "autonomic" && (
        <div className="mx-auto max-w-4xl px-5 pt-8">
          <Link href="/autonomic/care#pharmacopuncture" className="flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-line bg-[#f4f8f4] hover:border-primary">
            <div className="py-5 pl-5 sm:pl-8">
              <h2 className="text-xl font-bold text-[#143d36] sm:text-2xl">2주 동안 어디에 약침을 맞나요?</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">종아리부터 머리까지, 2주 동안 치료하는 부위를 그림으로 확인하세요.</p>
              <p className="mt-3 text-sm font-semibold text-primary">치료 순서와 비용 보기 →</p>
            </div>
            <Image src="/images/autonomic/consultation.webp" width={948} height={1101} alt="" sizes="(min-width: 640px) 160px, 30vw" className="w-[30vw] max-w-40 shrink-0 self-stretch object-cover" />
          </Link>
        </div>
      )}
      {/* 네이버 하위링크 카드용 대표이미지 — 본문 최상단의 첫 이미지이자 최대 이미지.
          /autonomic 은 이번 캐러셀 타깃이 아니라 배너를 두지 않는다. */}
      {category === "diet" && <DietQuestionGuide showCost />}
      {category !== "autonomic" && category !== "pain" && <PageHeroBanner page={category} />}

      {category === "skin" && <section className="section-padding !pb-0 !pt-8">
        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          <Link href="/skin/toning" className="card block p-6 transition-colors hover:border-primary"><SectionBadge label="토닝관리" /><h2 className="mt-3 text-lg font-semibold text-ink">{GENESIS_TONING.name} →</h2><p className="mt-2 text-base leading-relaxed text-muted">{TONING_SESSION} {painWon(GENESIS_TONING.price)} · {SKIN_LASER_AFTERCARE} 포함</p></Link>
          <Link href={PIGMENTATION_PATH} className="card block p-6 transition-colors hover:border-primary"><SectionBadge label="맞춤 레이저 치료" /><h2 className="mt-3 text-lg font-semibold text-ink">{PIGMENTATION_PRICES.facePackage} →</h2><p className="mt-2 text-sm leading-relaxed text-muted">얼굴 전체 1회 {painWon(PIGMENTATION_PRICES.single)} · {SKIN_LASER_AFTERCARE} 포함</p></Link>
          <Link href="/skin/hair-removal" className="card block p-6 transition-colors hover:border-primary"><SectionBadge label="얼굴 제모" /><h2 className="mt-3 text-lg font-semibold text-ink">엘리멘트 TL 제모 안내 →</h2><p className="mt-2 text-base leading-relaxed text-muted">남녀 공통, 인중＋앞턱·얼굴전체의 가격과 면도·관리 질문을 확인하세요.</p></Link>
          <Link href={LIFTING_PATH} className="card block p-6 transition-colors hover:border-primary"><SectionBadge label="리프팅" /><h2 className="mt-3 text-lg font-semibold text-ink">더블리프팅 안내 →</h2><p className="mt-2 text-sm leading-relaxed text-muted">슈링크·볼뉴머 각 300샷을 함께 받는 더블리프팅의 가격과 시술 간격을 확인하세요.</p></Link>
        </div>
      </section>}

      {/* Diet / Skin / Autonomic 치료 안내 페이지 배너 */}
      {(category === "diet" ||
        category === "skin" ||
        (category === "autonomic" && posts.length > 0)) && (
        <section className="section-padding !pb-4 !pt-8">
          <SectionReveal>
            <Link
              href={
                category === "diet"
                  ? "/diet/program"
                  : category === "skin"
                    ? "/skin/spot"
                    : "/autonomic/care"
              }
              className="card group mx-auto flex max-w-3xl items-center justify-between gap-5 p-6 sm:p-7"
            >
              <div className="min-w-0 flex-1">
                <SectionBadge label="치료 안내" />
                <h2 className="font-serif mt-2 text-[1.05rem] font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-primary sm:text-[1.15rem]">
                  {category === "diet"
                    ? "일산감비환 상담과 처방 과정 보기"
                    : category === "skin"
                      ? "점·편평사마귀·쥐젖 제거 안내 보기"
                      : "이명·어지럼·두통 치료 안내 보기"}
                </h2>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
                  {category === "diet"
                    ? "한 상자 분량, 복용 시간, 약을 드신 뒤 불편할 때"
                    : category === "skin"
                      ? "얼굴과 목의 시술비, 레이저 시술 후 관리"
                      : "증상이 시작된 시점과 불편한 상황에 따라 진료합니다."}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-primary transition-colors duration-200 group-hover:bg-surface"
              >
                →
              </span>
            </Link>
          </SectionReveal>
        </section>
      )}

      {/* Diet 전문 페이지 배너 */}
      {category === "diet" && (
        <section className="section-padding !pb-4 !pt-8">
          <SectionReveal>
            <a
              href="https://diet.ilsanhan.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="card group mx-auto flex max-w-3xl items-center justify-between gap-5 p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
            >
              <div className="min-w-0 flex-1">
                <SectionBadge label="전문 페이지" />
                <h2 className="font-serif mt-2 text-[1.05rem] font-semibold leading-snug text-text group-hover:text-accent transition-colors duration-200 sm:text-[1.15rem]">
                  일산감비환 전문 페이지
                </h2>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-text-muted">
                  처방 사례, 비용 안내, 상담 예약까지 한 곳에서 확인하세요.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-accent transition-all duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-bg"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </a>
          </SectionReveal>
        </section>
      )}

      {/* 부위와 질문의 순서는 구조화 데이터와 일치시킨다. */}
      {groups.length > 0 && (
        <section className="section-padding !pt-8">
          <div className="mx-auto max-w-3xl space-y-10 [word-break:keep-all]">
            {groups.map((group) => (
              <GroupWrapper key={group.name}>
                <div id={category === "pain" ? PAIN_GROUP_IDS[group.name] : undefined} className="scroll-mt-32">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-3">
                    <h2 className="font-serif text-[1.05rem] font-semibold leading-snug text-ink">
                      {category === "pain" ? (group.name === "손목·손" ? "손목과 손가락" : group.name === "목·팔저림" ? "목과 팔 저림" : group.name === "허리" ? "허리와 다리 저림" : group.name) : group.name}
                    </h2>
                    {category === "pain" && <a href="#symptom-finder" className="py-2 text-sm font-semibold text-[#155449] underline underline-offset-4">부위 다시 선택 ↑</a>}
                    {group.hub && (
                      <Link
                        href={group.hub.href}
                        className="inline-flex min-h-11 shrink-0 items-center text-sm text-primary underline underline-offset-4"
                      >
                        {group.hub.label}
                      </Link>
                    )}
                  </div>
                  <QuestionLinks fold={category === "pain"}>
                    {group.items.map((post) => (
                      <li key={post.slug}>
                        <Link
                          href={postPath(category, post.slug)}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5 transition-colors duration-200 hover:bg-surface"
                        >
                          <span className="min-w-0 text-[0.95rem] leading-snug text-ink transition-colors duration-200 group-hover:text-primary">
                            {post.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-primary"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </QuestionLinks>
                  {category === "pain" && group.name === "어깨" && (
                    <Link href={postPath("pain","목디스크-등통증")} className="mt-3 block rounded-xl bg-[#eff6f2] px-4 py-4 text-[16px] font-semibold text-[#155449]">
                      승모근이 자꾸 뭉쳐요. 목 때문인가요, 어깨 때문인가요? →
                    </Link>
                  )}
                </div>
              </GroupWrapper>
            ))}
          </div>
        </section>
      )}

      {/* Posts */}
      {groups.length === 0 && (
      <section className="section-padding !pt-8">
        {posts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <SectionReveal key={post.slug}>
                <Link
                  href={postPath(category, post.slug)}
                  className="card group flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1"
                >
                  {post.thumbnail ? (
                    <div className="relative aspect-square overflow-hidden bg-bg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.thumbnail}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-square items-center justify-center bg-bg">
                      <span className="text-4xl text-accent opacity-30">
                        {label[0]}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-[1rem] font-semibold leading-snug text-text line-clamp-2 group-hover:text-accent transition-colors duration-200">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-text-muted line-clamp-3">
                      {post.description}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-[0.72rem] text-text-muted">
                        {formatDate(post.date)}
                      </p>
                      {post.tags.length > 0 && (
                        <div className="flex gap-1.5">
                          {post.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-[0.7rem] text-accent"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        ) : (
          /* 글이 0편일 때.
             "아직 작성된 글이 없습니다" 한 줄은 비어 있는 게 아니라
             **고장 난 것처럼** 보인다 — 사람도 크롤러도 그렇게 읽는다.
             카테고리 인덱스는 글 목록이 없더라도 갈 곳을 주는
             내비게이션 페이지 역할은 할 수 있으므로, 실제로 존재하는
             진료 안내 · 다른 카테고리로 내보낸다. */
          <SectionReveal>
            <div className="card mx-auto max-w-3xl p-7 sm:p-9">
              <SectionBadge label="증상별 진료 안내" />
              <h2 className="font-serif mt-2 text-[1.05rem] font-semibold leading-snug text-ink sm:text-[1.15rem]">
                {category === "autonomic" ? "이명·어지럼·두통, 궁금한 증상부터 확인하세요" : `${label} 진료와 환자 질문`}
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                {category === "autonomic" ? "언제부터 불편했는지, 수면과 소화는 어떤지, 현재 복용하는 약이 있는지 함께 살펴봅니다. 기존 검사 결과가 있다면 상담할 때 가져오세요. 아래에서 증상별 진료 과정과 자주 묻는 질문을 읽으실 수 있습니다." : "진료 과정과 자주 묻는 질문을 모았습니다."}
              </p>

              <div className="mt-6 grid gap-3">
                {category === "autonomic" && <>
                  <Link href="/internal/dyspepsia" className="rounded-xl border border-line px-4 py-4 text-base font-semibold text-primary hover:bg-surface">소화가 더디고 속이 불편할 때의 진료 안내 →</Link>
                  <Link href="/herbal/tonic/autonomic" className="rounded-xl border border-line px-4 py-4 text-base font-semibold text-primary hover:bg-surface">두통·어지럼과 수면 불편의 한약 상담 →</Link>
                </>}
                <Link
                  href={EMPTY_STATE_LINKS[category].href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5 transition-colors duration-200 hover:bg-surface"
                >
                  <span className="min-w-0">
                    <span className="block text-[0.95rem] font-semibold text-ink transition-colors duration-200 group-hover:text-primary">
                      {EMPTY_STATE_LINKS[category].title}
                    </span>
                    <span className="mt-0.5 block text-[0.8rem] text-muted">
                      {EMPTY_STATE_LINKS[category].blurb}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-primary">
                    →
                  </span>
                </Link>

                <Link
                  href="/pain"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5 transition-colors duration-200 hover:bg-surface"
                >
                  <span className="min-w-0">
                    <span className="block text-[0.95rem] font-semibold text-ink transition-colors duration-200 group-hover:text-primary">
                      통증 · 근골격 의학정보
                    </span>
                    <span className="mt-0.5 block text-[0.8rem] text-muted">
                      환자분들이 자주 물으시는 질문에 답한 글 모음입니다.
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-primary">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </SectionReveal>
        )}
      </section>
      )}

      {category === "pain" && <><section className="px-5"><PainCare /></section><PageHeroBanner page="pain" /></>}
      {category !== "autonomic" && category !== "pain" && <FocusReadings focus={category} questions={false} />}
      {category === "pain" && <MobileConsultationBar label="통증 진료 문의" />}
    </>
  );
}

function QuestionLinks({ children, fold }: { children: React.ReactNode[]; fold: boolean }) {
  if (!fold || children.length <= 3) return <ul className="mt-4 space-y-2.5">{children}</ul>;
  return <>
    <ul className="mt-4 space-y-2.5">{children.slice(0, 3)}</ul>
    <details className="group mt-2">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-primary">
        <span className="group-open:hidden">질문 {children.length - 3}개 더 보기</span>
        <span className="hidden group-open:inline">질문 접기</span>
      </summary>
      <ul className="space-y-2.5">{children.slice(3)}</ul>
    </details>
  </>;
}
