import painShortcuts from "./src/lib/pain-shortcuts.json";
import type { NextConfig } from "next";

const renamedLaserGuides = [
  ["/skin/슈링크-피코토닝-제네시스-차이", "/skin/슈링크-제네시스-색소치료-차이"],
  ["/skin/피코토닝-효과-횟수", "/skin/pigmentation#prices"],
  ["/skin/피코토닝-가격-제네시스", "/skin/제네시스-색소레이저-가격"],
  ["/skin/피코토닝-제네시스-차이", "/skin/제네시스-색소레이저-차이"],
  ["/skin/피코토닝-피부톤-미백", "/skin/기미-주근깨-흑자-차이"],
  ["/skin/한의원-피코토닝-상담-시술", "/skin/한의원-피부레이저-상담-시술"],
  ["/skin/일산-루비레이저-피코토닝", "/skin/일산-루비레이저-피코레이저"],
  ["/blog/일산-브이빔-ipl-피코토닝", "/blog/일산-홍조-색소레이저"],
  ["/blog/일산-브이빔-ipl-색소레이저", "/blog/일산-홍조-색소레이저"],
  ["/blog/일산-ldm-아쿠아필-아그네스", "/blog/일산-ldm-아쿠아필-골드ptt"],
] as const;

const nextConfig: NextConfig = {
  // Windows 로컬 빌드에서 많은 페이지·OG 이미지를 동시에 생성할 때의 메모리 사용을 제한한다.
  ...(process.platform === "win32" ? { experimental: { cpus: 2 } } : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  compress: true,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    }, {
      source: "/fonts/pretendard-1.3.9/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }, {
      source: "/fonts/noto-serif-kr-v1/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }, {
      source: "/images/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    }];
  },
  async redirects() {
    // 이전 건강정보 경로 중 현재 같은 원고가 남아 있는 주소만 이전한다.
    // 미발행 welcome과 삭제된 글은 404를 유지하며, 검토 중 원고의 noindex도 유지한다.
    return [
      { source: "/images/clinic/chuna.webp", destination: "/images/clinic/chuna-home.webp", permanent: true },
      // Stable, first-party SMS links. No patient or visit identifiers.
      ...Object.entries(painShortcuts).map(([key, slug]) => ({
        source: "/go/" + key, destination: encodeURI("/pain/" + slug), permanent: false,
      })),
      ...renamedLaserGuides.map(([source, destination]) => ({
        source: encodeURI(source),
        destination: encodeURI(destination),
        permanent: true,
      })),
      { source: encodeURI("/skin/일산-스킨부스터-리쥬란-쥬베룩"), destination: "/skin/pigmentation", permanent: true },
      // Host 조건으로 연구노트 서브도메인의 내부 rewrite와 충돌하지 않게 한다.
      {
        source: "/research/:path*",
        has: [{ type: "host", value: "(www\\.)?ilsanhan\\.com" }],
        destination: "https://research.ilsanhan.com/:path*",
        permanent: true,
      },
      { source: "/health-info", destination: "/blog", permanent: true },
      { source: "/health-info/20260418-post-1", destination: "/pain/20260418-post-1", permanent: true },
      { source: "/health-info/20260418-post-2", destination: "/diet/20260418-post-2", permanent: true },
      { source: "/health-info/20260418-post-3", destination: "/pain/20260418-post-3", permanent: true },
      { source: "/health-info/20260419-post-1", destination: "/pain/20260419-post-1", permanent: true },
      { source: "/health-info/20260419-post-2", destination: "/pain/20260419-post-2", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blogthumb.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "**.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
