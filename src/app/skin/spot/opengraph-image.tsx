import { OG_CONTENT_TYPE, OG_SIZE, pageOgImage } from "@/lib/og-page-image";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "일산한의원 잡티 제거 · 샤인필 어븀야그와 유펄스 CO₂ · 레이저 선택 추가 비용 없음";

export default function Image() {
  return pageOgImage({
    lead: "잡티 제거 레이저 두 가지",
    accent: "어븀야그 · CO₂ 동일 가격",
  });
}
