import { painConsultation, PainQuestion } from "./PainQuestions";
import { PAIN_GROUP_POSTS } from "@/lib/pain-groups";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  CATEGORY_LABEL,
  type Category,
  autoLinkMarkdown,
  getPostBySlug,
  getRelatedPosts,
  toISO8601KST,
} from "@/lib/blog-local";
import PostContent from "@/components/PostContent";
import ArticleContents from "@/components/ArticleContents";
import ClinicCta from "@/components/ClinicCta";
import { painPostHub } from "@/lib/pain-groups";
import { skinPostHub, SKIN_GUIDE_SLUGS, SPOT_QUESTION_SLUGS, HAIR_REMOVAL_SLUGS, LIFTING_SLUGS, PIGMENTATION_SLUGS } from "@/lib/skin-guides";
import { CONSULTATION_GUIDE_SLUGS } from "@/lib/regional-guides";
import SkinResearchLinks from "@/components/SkinResearchLinks";
import { FocusReadings } from "@/components/FocusGuides";
import { CATEGORY_META } from "@/lib/categories";
import { postImagePath } from "@/lib/og-image";
import { postPath } from "@/lib/slug";
import JsonLd from "@/components/JsonLd";
import { DOCTOR_SLUGS, articleNode, buildGraph, faqEntities, physicianStub } from "@/lib/schema";
import { parsePostFaq } from "@/lib/post-faq";

const SITE_URL = "https://www.ilsanhan.com";

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
  } catch {
    return "";
  }
}

export default function CategoryPostPage({
  category,
  slug,
}: {
  category: Category;
  slug: string;
}) {
  // getPostBySlug 가 NFC 정규화까지 한다 — params 를 여기서 다시 만지지 않는다
  const post = getPostBySlug(slug, category);
  if (!post || !post.published) notFound();

  const label = CATEGORY_LABEL[category];
  // 이후로는 params 의 slug 가 아니라 정규화된 post.slug 만 쓴다
  const isSkinGuide = category === "skin" && SKIN_GUIDE_SLUGS.includes(post.slug);
  const isSpotQuestion = category === "skin" && SPOT_QUESTION_SLUGS.includes(post.slug);
  const kakaoLabel = category === "pain" ? "카카오톡으로 원장님 상담 요청"
    : category === "diet" ? "감비환 처방·비용 문의"
    : isSpotQuestion ? "제거 부위·비용·예약 문의"
    : category === "skin" && HAIR_REMOVAL_SLUGS.includes(post.slug) ? "얼굴·수염 제모 예약 문의"
    : category === "skin" && LIFTING_SLUGS.includes(post.slug) ? "리프팅 구성·예약 문의"
    : category === "skin" && PIGMENTATION_SLUGS.includes(post.slug) ? "색소 진료·예약 문의"
    : "진료·예약 문의";
  // 새 글은 본문에 문맥에 맞는 링크를 직접 배치했다.
  const painGroup = category === "pain" && Object.keys(PAIN_GROUP_POSTS).find(group =>
    group !== "교통사고" && PAIN_GROUP_POSTS[group].includes(post.slug)
  );
  const linkedContent = painGroup || isSkinGuide || isSpotQuestion ? post.content : autoLinkMarkdown(post.content, post.slug);
  const relatedPosts = getRelatedPosts(post.slug, 3, category);
  // 그룹 배열(lib/pain-groups.ts)이 정본이다. 글 쪽 프론트매터에 넣지 않는다.
  const hub = category === "pain" ? painPostHub(post.slug) : category === "skin" ? skinPostHub(post.slug) : undefined;
  const headings = [...linkedContent.matchAll(/^## (.+)$/gm)].map((m) => m[1]);

  // 파생 OG(1200x630) → 원본 썸네일 → 카테고리 대표 OG 순으로 폴백.
  // 폴더 키는 슬러그가 아니라 파일 ID 다.
  const imagePath = postImagePath(
    post.id,
    post.thumbnail,
    CATEGORY_META[category].ogImage
  );
  const absoluteImage = imagePath.startsWith("http")
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;

  // 본문의 "자주 묻는 질문" 섹션을 그대로 FAQPage 로 올린다.
  // 화면에 렌더하는 문자열(linkedContent)에서 뽑으므로, 화면에 없는 FAQ 가
  // 스키마에만 실리는 일이 생기지 않는다.
  const faq = faqEntities(parsePostFaq(linkedContent));

  const path = postPath(category, post.slug);
  const graph = buildGraph({
    path,
    name: post.title,
    description: post.description,
    image: absoluteImage,
    breadcrumbName: post.title,
    faq: faq.length ? faq : undefined,
    nodes: [
      articleNode({
        path,
        headline: post.title,
        description: post.description,
        datePublished: toISO8601KST(post.date),
        dateModified: toISO8601KST(post.updated ?? post.date),
        image: absoluteImage,
        author: post.author,
      }),
      // author 가 Physician 을 가리키면 참조가 끊기지 않도록 함께 넣는다
      physicianStub(post.author),
    ],
  });

  if (painGroup) {
    return <><JsonLd graph={graph} /><PainQuestion post={post} group={painGroup} /></>;
  }

  return (
    <>
      <JsonLd graph={graph} />
      {/* Hero */}
      <section className="bg-[var(--surface)]">
        <div className="section-padding w-full !py-0 py-16 md:py-20">
          <Link
            href={hub?.href ?? `/${category}`}
            className="inline-flex min-h-11 items-center py-2 text-base leading-relaxed text-muted transition-colors hover:text-primary"
          >
            &larr; {hub?.label ?? `${label} 목록`}
          </Link>
          <h1 className="mt-5 text-[26px] font-bold leading-[1.35] tracking-[-0.02em] text-ink md:text-[38px]">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[0.8rem] text-muted">
            <time dateTime={toISO8601KST(post.updated ?? post.date)}>{post.updated ? "최종 업데이트 " : ""}{formatDate(post.updated ?? post.date)}</time>
            <Link href={post.author ? (DOCTOR_SLUGS[post.author] ? `/doctor#${DOCTOR_SLUGS[post.author]}` : "/doctor") : "/about"} className="underline underline-offset-4">{post.author ? `작성 ${post.author} 한의사` : "일산한의원 건강정보"}</Link>
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-accent">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <ArticleContents headings={headings} />
        <article className={`prose-custom mx-auto max-w-3xl${isSkinGuide ? " skin-guide" : ""}`}>
          <PostContent markdown={linkedContent} headingAnchors />
        </article>
      </section>

      {/* 허브 역링크 — 이 글이 속한 그룹에 진료 안내 페이지가 있을 때만.
          전역 내비게이션의 링크는 모든 페이지에 똑같이 있어서 이 글과
          그 페이지가 이어져 있다는 신호가 되지 못한다. 여기서 따로 건다.
          앵커는 그 페이지의 이름 그대로 — 「자세히 보기」는 쓰지 않는다. */}
      {hub && (
        <section className="section-padding !pb-0 !pt-0">
          <div className="mx-auto max-w-3xl">
            <Link
              href={hub.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5 transition-colors duration-200 hover:bg-surface"
            >
              <span className="min-w-0 text-[0.95rem] leading-snug text-ink transition-colors duration-200 group-hover:text-primary">
                {hub.label}
              </span>
              <span aria-hidden="true" className="shrink-0 text-primary">
                →
              </span>
            </Link>
          </div>
        </section>
      )}

      {isSkinGuide && <SkinResearchLinks slug={post.slug} />}
      {(post.category === "pain" || post.category === "diet") && <FocusReadings focus={post.category} currentSlug={post.slug} />}
      {!isSkinGuide && <ClinicCta note={post.clinicNote} kakaoLabel={kakaoLabel} consultationPrompt={category === "pain" ? painConsultation : isSpotQuestion ? "제거를 고민하는 부위나 시술 후 달라진 점을 카카오톡으로 남겨주세요. 진료시간 내 의료진이 상담합니다." : undefined} />}

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="section-padding !pt-0">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-[1.25rem] font-semibold text-text">
              관련 글
            </h2>
            <div
              className="gold-divider mt-4"
              style={{ width: "3rem", marginLeft: 0 }}
            />
            <ul className="mt-6 space-y-4">
              {relatedPosts.map((rp) => (
                <li key={rp.slug}>
                  <Link
                    href={postPath(rp.category, rp.slug)}
                    className="group block rounded-md p-4 transition-colors hover:bg-white/5"
                  >
                    <h3 className="font-serif text-[1rem] font-semibold text-text group-hover:text-accent transition-colors">
                      {rp.title}
                    </h3>
                    {rp.description && (
                      <p className="mt-1.5 text-[0.85rem] leading-relaxed text-text-muted line-clamp-2">
                        {rp.description}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 피부 안내 글은 관련 글을 읽은 뒤 상담으로 이어지며, 상담 블록은 한 번만 표시한다. */}
      {isSkinGuide && <ClinicCta note={post.clinicNote} kakaoLabel={kakaoLabel} consultationPrompt={CONSULTATION_GUIDE_SLUGS.includes(post.slug) ? "피부 고민과 이전 시술 이력, 방문 희망일을 알려주세요. 원장님이 피부를 직접 진찰하고, 어떤 치료가 적합한지와 추가 검사가 필요한지 설명해 드립니다." : "고민 부위와 관심 있는 시술, 이전 시술 이력과 방문 희망일을 카카오톡으로 남겨주세요. 진료시간 내 의료진이 상담해드립니다."} />}

      {/* Bottom nav */}
      <section className="section-padding !pt-0 text-center">
        <Link href={hub?.href ?? `/${category}`} className="btn-ghost">
          {hub?.label ?? "목록으로 돌아가기"}
        </Link>
      </section>

    </>
  );
}
