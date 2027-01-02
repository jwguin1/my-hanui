/**
 * 사이트 네비게이션 단일 소스.
 * 데스크톱 드롭다운 / 모바일 아코디언이 이 배열을 공유한다.
 *
 * 계층은 들여쓰기가 아니라 "그룹 라벨"로 표현한다 —
 * 드롭다운은 평평한 목록이라 항목마다 들여쓰기를 주면 정렬이 어색해진다.
 */
import { CAROUSEL_TARGETS } from "@/lib/carousel-targets";

export type NavLink = { href: string; label: string };

/** 라벨이 없으면 구분 없는 단일 묶음 */
export type NavSection = { label?: string; items: NavLink[] };

export type NavGroup = {
  label: string;
  /** 하위가 없는 단일 링크 그룹 */
  href?: string;
  sections?: NavSection[];
};

export const SITE_NAV: NavGroup[] = [
  {
    label: "일산한의원",
    sections: [
      {
        items: [
          { href: "/about", label: CAROUSEL_TARGETS.about.navLabel },
          { href: "/doctor", label: CAROUSEL_TARGETS.doctor.navLabel },
        ],
      },
    ],
  },
  {
    label: "진료",
    sections: [
      {
        label: "통증진료",
        items: [
          { href: "/pain/acute#acupuncture", label: "침치료" },
          { href: "/pain/acute#physical-therapy", label: "물리치료" },
          { href: "/pain/acute", label: "급성 통증" },
          { href: "/pain/chronic", label: "만성 통증" },
          { href: "/pain/chuna", label: "추나치료" },
          { href: "/pain/pharmacopuncture", label: "초음파 유도하 약침치료" },
          { href: "/accident", label: "교통사고" },
          { href: "/home-visit", label: "방문진료 · 집으로 찾아가는 한의사" },
        ],
      },
      {
        label: "한약 · 내과",
        items: [
          { href: "/herbs", label: "오늘의 한약 · 복약편지" },
          { href: "/herbal/insurance", label: "보험한약 · 6개 질환" },
          { href: "/internal/dyspepsia", label: "소화불량" },
          { href: "/herbal/tonic", label: "체질보약 · 비급여 한약" },
          { href: "/autonomic/care", label: "이명·어지럼·두통" },
        ],
      },
      {
        label: "미용 · 대사",
        items: [
          { href: "/diet/program", label: "일산감비환 · 다이어트" },
          { href: "/skin/spot", label: "잡티 제거" },
          { href: "/skin/pigmentation", label: "흑자·홍조·주근깨 무제한 제거" },
          { href: "/skin/toning", label: "롱펄스 제네시스 토닝" },
          { href: "/skin/lifting", label: "리프팅 · 슈링크·볼뉴머" },
          { href: "/skin/hair-removal", label: "제모 · 얼굴·수염" },
        ],
      },
    ],
  },
  {
    label: "콘텐츠",
    sections: [
      {
        // 논문 아카이브 — 진료 안내가 아니라 "읽는 것" 이므로 콘텐츠 안에 둔다
        label: "질환별 의학정보",
        // 앵커 텍스트 = 페이지 title 앞부분. 네이버가 카드 라벨을 앵커에서
        // 뽑든 title 에서 뽑든 같은 말이 나오게 한다 (carousel-targets.ts 참조)
        //
        // 발행된 질문 글이 있는 카테고리는 콘텐츠 목록으로도 연결한다.
        items: [
          { href: "/blog", label: "전체 진료 질문 검색" },
          { href: "/conditions", label: "증상·검사별 진료 선택" },
          { href: "https://research.ilsanhan.com", label: "연구노트 · 논문으로 읽는 진료" },
          { href: "/pain", label: CAROUSEL_TARGETS.pain.navLabel },
          { href: "/diet", label: "일산감비환 · 복용 질문" },
          { href: "/skin", label: "피부 · 리프팅 질문 모음" },
          { href: "/skin/questions", label: "피부 고민별 치료 선택" },
          { href: "/aftercare", label: "치료 후 관리" },
        ],
      },
      {
        label: "칼럼 · 영상",
        items: [
          { href: "/column", label: "의학칼럼" },
          { href: "/media", label: "유튜브" },
        ],
      },
    ],
  },
  { label: "진료비·시간", href: "/pricing" },
  { label: CAROUSEL_TARGETS.contact.navLabel, href: "/contact" },
];

/** 현재 경로가 해당 링크(또는 그 하위)인지 */
export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** 그룹 안에 활성 링크가 있는지 */
export function isActiveGroup(pathname: string, group: NavGroup) {
  if (group.href) return isActivePath(pathname, group.href);
  return (group.sections ?? []).some((s) =>
    s.items.some((i) => isActivePath(pathname, i.href))
  );
}
