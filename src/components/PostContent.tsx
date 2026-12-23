import PainGuidePhoto from "./PainGuidePhoto";
import photos from "@/lib/pain-photos.json";
import Image from "next/image";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Children, isValidElement, type ReactNode } from "react";

function cellText(children: ReactNode): string {
  return Children.toArray(children).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement<{ children?: ReactNode }>(child) ? cellText(child.props.children) : "";
  }).join("");
}

function isGuidePhoto(src: string) {
  return src.startsWith("/images/pain-guide/") || src === "/images/clinic/acupuncture.webp" || src === "/images/clinic/ultrasound.webp";
}

export default function PostContent({ markdown, headingAnchors = false }: { markdown: string; headingAnchors?: boolean }) {
  let imgIndex = 0;
  let headingIndex = 0;

  return (
    <Markdown
      /* GFM 표를 켠다. 없으면 파이프 표가 <p> 안에 문자 그대로 박힌다 —
         본문 24편의 표가 그 상태로 배포돼 있었다.

         singleTilde: false 가 핵심이다. GFM 기본값은 물결 하나짜리
         취소선(~text~)도 인정하는데, 본문에는 "1~3주 | 2~4주" 같은
         숫자 범위가 흔하다. 한 줄에 물결이 둘이면 그 사이가 통째로
         취소선이 된다 (해당 7줄 확인). 켜지 않는다. */
      remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
      components={{
        // 페이지 헤더가 문서의 H1을 맡는다. 이전 원고의 # 제목은 본문 제목으로 표시한다.
        h1({ children }) {
          return <h2 className="scroll-mt-28">{children}</h2>;
        },
        h2({ children }) {
          return <h2 id={headingAnchors ? `section-${++headingIndex}` : undefined} className="scroll-mt-28">{children}</h2>;
        },
        /* 표는 가로 스크롤 컨테이너로 감싼다 — 모바일에서 페이지 자체가
           옆으로 밀리면 안 된다. react-markdown 은 <table> 을 그대로 뱉으므로
           여기서 감싸주지 않으면 감쌀 곳이 없다. */
        table({ children }) {
          return (
            <div className="prose-table-wrap">
              <table>{children}</table>
            </div>
          );
        },
        td({ children, style }) {
          const content = cellText(children);
          const priceWithNote = /^\s*(\d[\d,.]*(?:만)?원)\s+(※\s+.+?)\s*$/.exec(content);
          if (priceWithNote) {
            const [, price, priceNote] = priceWithNote;
            return (
              <td style={style} className="prose-price">
                <strong>{price}</strong>
                <span className="block text-sm font-medium text-ink">{priceNote}</span>
              </td>
            );
          }
          const isPrice = /^\s*\d[\d,.]*(?:만(?:\d+천)?(?:\d+백)?|천(?:\d+백)?|백)?원\s*$/.test(content);
          return <td style={style} className={isPrice ? "prose-price" : undefined}>{children}</td>;
        },
        p({ node, children }) {
          const first = node?.children[0];
          if (node?.children.length === 1 && first?.type === "element" && first.tagName === "img" && isGuidePhoto(String(first.properties.src))) {
            return <div>{children}</div>;
          }
          return <p>{children}</p>;
        },
        img({ src, alt }) {
          if (!src || typeof src !== "string") return null;
          if (isGuidePhoto(src)) {
            const name = src.split("/").pop()?.replace(/\.webp$/, "") as keyof typeof photos;
            return <PainGuidePhoto src={src} alt={alt ?? ""} motion={src.startsWith("/images/pain-guide/") ? photos[name] : undefined} />;
          }
          const current = imgIndex++;
          const isFirst = current === 0;
          return (
            <span className="article-img-wrapper">
              <Image
                src={src}
                alt={alt ?? ""}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 768px"
                priority={isFirst}
                loading={isFirst ? "eager" : "lazy"}
                className="article-img"
              />
            </span>
          );
        },
      }}
    >
      {markdown}
    </Markdown>
  );
}
