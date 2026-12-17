import { OG_CONTENT_TYPE, OG_SIZE, pageOgImage } from "@/lib/og-page-image";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "일산한의원 더블리프팅 – 슈링크·볼뉴머 각 300샷";

export default function Image() {
  return pageOgImage({ lead: "슈링크 300샷 + 볼뉴머 300샷", accent: "더블리프팅" });
}
