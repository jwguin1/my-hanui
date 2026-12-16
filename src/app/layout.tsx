import type { Metadata } from "next";
import { SITE_VERIFICATION } from "@/lib/site-verification";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import SiteAnalytics from "@/components/SiteAnalytics";
import KakaoButton from "@/components/KakaoButton";

const SITE_URL = "https://www.ilsanhan.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "일산한의원 | 이마트풍산점 – 고양시 일산 한의원",
    template: "%s | 일산한의원",
  },
  description:
    "고양시 일산동구 풍산역 2번 출구 도보 1분, 이마트 풍산점 3층. 평일 야간·일요일·공휴일 진료와 휴진 일정, 초음파·혈액검사, 통증·한약·피부 진료 안내. 주차 3시간 무료.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "일산한의원",
    title: "일산한의원 | 이마트풍산점 – 고양시 일산 한의원",
    description:
      "고양시 일산동구 풍산역 2번 출구 도보 1분, 이마트 풍산점 3층. 평일 야간·일요일·공휴일 진료와 휴진 일정, 초음파·혈액검사, 통증·한약·피부 진료 안내. 주차 3시간 무료.",
    // 실제 파일 치수와 일치시킬 것 (public/og-image.jpg = 1200x630).
    // 하위 페이지는 openGraph 를 선언하는 순간 이 images 를 상속받지 못하므로
    // 반드시 lib/page-metadata.ts 의 pageMetadata() 를 통해 metadata 를 만든다.
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "일산한의원 이마트풍산점",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  verification: { google: SITE_VERIFICATION.google },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="alternate" type="application/rss+xml" title="일산한의원 새 글" href="/rss.xml" />
        <link rel="help" type="text/plain" title="일산한의원 정보와 안내 페이지" href="/llms.txt" />
      </head>
      <body>
        <a className="skip-link" href="#main">본문 바로가기</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <KakaoButton />
        <SiteAnalytics />
      </body>
    </html>
  );
}
