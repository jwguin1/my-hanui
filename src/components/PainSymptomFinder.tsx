import Link from "next/link";
import { PAIN_GROUP_IDS, PAIN_GROUP_ORDER } from "@/lib/pain-groups";

export function PainBodyLinks() {
  return <nav aria-label="아픈 부위별 질문 찾기" className="flex flex-wrap gap-2">
    {PAIN_GROUP_ORDER.map(name => <Link key={name} href={`/pain#${PAIN_GROUP_IDS[name]}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 py-2 text-base font-medium text-primary hover:bg-surface">{name}</Link>)}
  </nav>;
}
