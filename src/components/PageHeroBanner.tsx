import {
  CAROUSEL_TARGETS,
  type CarouselTargetKey,
} from "@/lib/carousel-targets";

// 정사각형 원본을 첫 이미지로 사용한다. 같은 사진이 본문 제목과 겹치면 사진 부분만 보여준다.
export function BannerPhoto({ page, sizes, className, alt }: {
  page: CarouselTargetKey; sizes: string; className: string; alt?: string;
}) {
  const { hero } = CAROUSEL_TARGETS[page];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={hero.src}
      srcSet={[480, 768, 1080].map(width => hero.src.replace(".jpg", "-" + width + ".webp") + " " + width + "w").join(", ")}
      sizes={sizes}
      alt={alt ?? hero.alt}
      width={1080}
      height={1080}
      fetchPriority="high"
      loading="eager"
      decoding="async"
      className={className}
    />
  );
}

export default function PageHeroBanner({ page }: { page: CarouselTargetKey }) {
  return (
    <div className="section-padding !py-10">
      <BannerPhoto page={page} sizes="(max-width: 767px) calc(100vw - 48px), 680px"
        className="mx-auto block w-full max-w-[680px] rounded-2xl border border-line" />
    </div>
  );
}
