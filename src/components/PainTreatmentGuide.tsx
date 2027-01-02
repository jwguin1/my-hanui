import ClinicClip from "./ClinicClip";
import Link from "next/link";
import ClinicPhoto from "@/components/ClinicPhoto";
import ConsultationActions from "@/components/ConsultationActions";
import JsonLd from "@/components/JsonLd";
import { CLINIC } from "@/lib/clinic";
import { buildGraph, faqEntities } from "@/lib/schema";
import { painWon } from "@/lib/pricing";

export type TreatmentGuide = {
  path: string;
  title: string;
  name: string;
  description: string;
  photo: "chuna" | "ultrasound";
  example: string;
  steps: [string, string][];
  prices: [string, number][];
  priceNote: string;
  precautions: string;
  after: string;
  faq: { q: string; a: string }[];
  links: [string, string][];
};

const link = "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";
const heading = "font-serif text-2xl font-semibold leading-snug text-ink sm:text-3xl";

export default function PainTreatmentGuide({ guide: g }: { guide: TreatmentGuide }) {
  const graph = buildGraph({
    path: g.path, name: g.title, description: g.description, breadcrumbName: g.name,
    about: { "@type": "MedicalTherapy", name: g.name },
    faq: faqEntities(g.faq),
  });
  return <>
    <JsonLd graph={graph} />
    <div className="break-keep text-base leading-7 text-ink [overflow-wrap:anywhere]">
      <header className="mx-auto grid max-w-6xl items-center gap-7 px-5 py-9 sm:px-8 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <Link href="/pain" className="font-semibold text-primary hover:underline">← 통증·근골격 진료 질문</Link>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight lg:text-5xl">{g.name}</h1>
          <h2 className="mt-5 break-keep text-xl font-semibold leading-snug">{g.photo==="chuna" ? "주차할 때 목이 잘 안 돌아가는데, 추나를 받아야 할까요?" : "약침을 놓을 때 초음파로 뭘 보나요?"}</h2>
          <p className="mt-3 text-lg leading-8">{g.description}</p>
          <p className="mt-3 text-muted">{g.example}</p>
          <nav aria-label="진료 안내 바로가기" className="mt-5 flex flex-wrap gap-x-6">
            <a href="#prices" className={link}>비용 보기</a>
            <a href="#care" className={link}>치료 과정</a>
            <Link href="/doctor#weekly-schedule" className={link}>의료진 시간표</Link>
          </nav>
        </div>
        {g.photo==="ultrasound" ? <ClinicClip name="ultrasound" /> : <ClinicPhoto photo={g.photo} caption={false} />}
      </header>
      <section id="prices" className="scroll-mt-28 bg-surface">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 py-9 md:grid-cols-2 md:gap-14 md:px-8 md:py-12">
          <div>
            <h2 className={heading}>{g.name} 비용</h2>
            <p className="mt-4">{g.priceNote}</p>
            <Link href="/pricing#pain" className={link}>전체 진료비 확인 →</Link>
          </div>
          <dl className="self-center border-y border-primary/30">
            {g.prices.map(([label, value]) => <div className="flex justify-between gap-3 border-b border-line py-4 last:border-0" key={label}>
              <dt>{label}</dt><dd className="shrink-0 text-lg font-bold tabular-nums text-primary">{painWon(value)}</dd>
            </div>)}
          </dl>
        </div>
      </section>
      <div className="mx-auto max-w-3xl space-y-12 px-5 py-12 sm:px-8 sm:py-16">
        <section id="care" className="scroll-mt-28">
          <h2 className={heading}>{g.name} 과정</h2>
          <ol className="mt-6 space-y-6">
            {g.steps.map(([title, body], i) => <li key={title} className="flex gap-4">
              <span className="font-serif text-2xl font-semibold text-primary" aria-hidden="true">0{i+1}</span>
              <div><h3 className="text-lg font-bold">{title}</h3><p className="mt-1">{body}</p></div>
            </li>)}
          </ol>

          <div className="mt-7 border-l-4 border-primary/50 bg-surface p-5">
            <h3 className="font-bold">치료 전에 알려주세요</h3>
            <p className="mt-1">{g.precautions}</p>
            <h3 className="mt-4 font-bold">치료를 받은 뒤에는요?</h3>
            <p className="mt-1">{g.after}</p>
          </div>
        </section>
        <section>
          <h2 className={heading}>자주 묻는 질문</h2>
          <dl className="mt-5 divide-y divide-line">
            {g.faq.map(({q,a}) => <div className="py-4" key={q}>
              <dt className="text-lg font-bold text-primary">{q}</dt><dd className="mt-2">{a}</dd>
            </div>)}
          </dl>
          <nav aria-label="관련 진료와 질문" className="mt-3 flex flex-col items-start">
            {g.links.map(([href, label]) => <Link href={href} key={href} className={link}>{label} →</Link>)}
          </nav>
        </section>
        <section className="rounded-2xl bg-surface p-6 sm:p-8">
          <h2 className={heading}>방문 전 확인하세요</h2>
          <p className="mt-3">풍산역 2번 출구에서 도보 1분, {CLINIC.building}입니다. {CLINIC.receptionNote}</p>
          <div className="my-3 flex flex-wrap gap-x-6">
            <Link className={link} href="/doctor#weekly-schedule">요일별 진료 원장님</Link>
            <Link className={link} href="/contact#visit-date">진료일·휴진일 확인</Link>
          </div>
          <ConsultationActions directions />
        </section>
      </div>
    </div>
  </>;
}
