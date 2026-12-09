import { OG_CONTENT_TYPE, OG_SIZE, pageOgImage } from "@/lib/og-page-image";
import { PIGMENTATION_PRICES, painWon } from "@/lib/pricing";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `일산한의원 ${PIGMENTATION_PRICES.facePackage} ${painWon(PIGMENTATION_PRICES.single)}`;

export default function Image() {
  return pageOgImage({ lead: "흑자·홍조·주근깨", accent: `무제한 제거 · ${painWon(PIGMENTATION_PRICES.single)}` });
}
