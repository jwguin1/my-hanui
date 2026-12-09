import { OG_CONTENT_TYPE, OG_SIZE, pageOgImage } from "@/lib/og-page-image";
import { GENESIS_TONING, TONING_SESSION, painWon } from "@/lib/pricing";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `일산한의원 ${GENESIS_TONING.name} ${TONING_SESSION} ${painWon(GENESIS_TONING.price)}`;

export default function Image() {
  return pageOgImage({ lead: GENESIS_TONING.name, accent: `${TONING_SESSION} · ${painWon(GENESIS_TONING.price)}` });
}
