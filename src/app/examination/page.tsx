import Link from "next/link";
import Image from "next/image";
import GuideQuestions from "@/components/GuideQuestions";
import PageHeader from "@/components/ui/PageHeader";
import ConsultationActions from "@/components/ConsultationActions";
import JsonLd from "@/components/JsonLd";
import { HeartMonitor } from "@/components/ui/icons";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_PHOTOS } from "@/lib/clinic-photos";
import { pageMetadata } from "@/lib/page-metadata";
import { buildGraph, faqEntities } from "@/lib/schema";

const info = {
  path: "/examination",
  title: "일산 초음파·혈액검사 한의원 | 원내 검사와 준비사항",
  description: "일산한의원에서 받으실 수 있는 근골격계·상복부·경동맥·갑상선 초음파와 혈액·소변검사, 금식 여부와 기존 검사 결과 상담을 안내합니다.",
};
export const metadata = pageMetadata(info);

const scans = [
  ["근골격계", "어깨나 손목, 발목을 움직일 때 힘줄과 주변 조직이 어떻게 움직이는지 살핍니다."],
  ["상복부", "간과 담낭 등 불편한 부위와 관련된 장기의 모양을 살핍니다."],
  ["경동맥", "목을 지나는 혈관의 벽과 혈액이 흐르는 모습을 확인합니다."],
  ["갑상선", "결절의 모양과 크기를 확인합니다. 갑상선 기능은 혈액검사로 살핍니다."],
];
const labs = [
  ["혈구검사(CBC)", "적혈구·백혈구·혈소판 수와 혈색소 등을 확인합니다. 빈혈이 의심될 때 활용합니다."],
  ["혈액 생화학검사", "혈당이나 간·신장 기능과 관련된 수치를 확인합니다. 증상에 따라 필요한 항목을 정합니다."],
  ["호르몬검사", "체중이나 생리 주기의 변화 등 증상에 맞춰 필요한 호르몬 검사를 상담합니다."],
  ["소변검사", "소변 색이나 배뇨 습관이 달라졌다면 혈뇨나 감염을 의심할 만한 소견이 있는지 살핍니다."],
];
const questions = [
  { q: "식사하고 왔는데 오늘 검사할 수 있나요?", a: "마지막으로 드신 음식과 시간을 알려주세요. 검사에 따라 바로 진행하거나 시간을 다시 잡을 수 있습니다. 어떤 검사를 받을지 모르신다면 먼저 진료를 받으셔도 됩니다." },
  { q: "다른 병원에서 찍은 MRI나 CT도 가져가나요?", a: "네. 영상과 판독지, 검사 날짜가 적힌 결과지를 가져오세요. 지난 검사 이후 달라진 증상과 함께 살피고 다시 검사할 필요가 있는지 설명합니다.", href: "/blog/일산-mri-ct-초음파-검사", label: "기존 검사 자료 준비하기" },
  { q: "초음파 검사를 받으면 약침도 맞게 되나요?", a: "초음파 검사와 초음파 유도 약침은 별개입니다. 문진과 진찰 결과를 바탕으로 치료가 필요한 이유와 비용을 설명하고 상의합니다.", href: "/pricing#pain", label: "약침 치료 비용 확인" },
  { q: "검사 비용과 결과는 언제 확인할 수 있나요?", a: "원하시는 검사와 부위를 알려주시면 예상 비용과 결과를 확인할 수 있는 시점을 안내합니다. 진료 중 항목이 정해지면 검사 전에 비용을 확인해 주세요. 결과는 현재 증상과 함께 설명하고 추가 검사나 다른 진료과의 진료가 필요하면 안내합니다." },
  { q: "주말이나 퇴근 후에도 검사할 수 있나요?", a: "검사 종류와 준비사항에 따라 가능한 시간이 다릅니다. 희망하시는 날짜와 도착 예정 시간을 전화나 카카오톡으로 먼저 알려주세요.", href: "/sunday#visit-date", label: "날짜별 진료시간 확인" },
];

function ExamList({ rows }: { rows: string[][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([name, text]) => (
        <div key={name} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
          <dt className="font-semibold text-primary">{name}</dt>
          <dd className="leading-7 text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

const linkStyle = "inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4";
export default function ExaminationPage() {
  const photo = CLINIC_PHOTOS.ultrasound;
  return (
    <>
      <JsonLd graph={buildGraph({ path: info.path, name: info.title, description: info.description, type: "MedicalWebPage", faq: faqEntities(questions) })} />
      <PageHeader badge="일산한의원 · 원내 검사" icon={<HeartMonitor size={16} />}
        lead="초음파·혈액검사" accent=" 안내"
        description="어떤 검사가 필요한지 미리 정하지 않으셔도 됩니다. 불편한 증상과 기존 검사 결과를 살펴 필요한 부위와 검사 항목을 함께 정합니다." />
      <nav className="mx-auto grid max-w-5xl grid-cols-2 justify-items-center border-b border-line px-5 py-3 text-sm sm:flex sm:justify-center sm:gap-x-6" aria-label="검사 바로가기">
        <a href="#ultrasound" className={linkStyle}>초음파</a>
        <a href="#lab" className={linkStyle}>혈액·소변검사</a>
        <a href="#preparation" className={linkStyle}>금식·검사 준비</a>
        <a href="#results" className={linkStyle}>비용·결과 문의</a>
      </nav>
      <div className="mx-auto max-w-5xl px-5 py-10 md:py-14">
        <section id="ultrasound" className="grid scroll-mt-24 items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div>
            <h2 className="mb-5 font-serif text-2xl font-semibold text-ink">초음파로 어느 부위를 보나요?</h2>
            <ExamList rows={scans} />
          </div>
          <figure>
            <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt}
              sizes="(min-width:1024px) 400px, 95vw" className="w-full rounded-2xl" />
            <figcaption className="mt-3 text-sm leading-6 text-muted">일산한의원 초음파 유도 약침 시술 모습<br />원내 초음파 장비 · {CLINIC.ultrasound.name} {CLINIC.ultrasound.count}대</figcaption>
            <Link className={linkStyle} href="/pain/chronic">초음파 유도 약침 안내 →</Link>
          </figure>
        </section>
        <section id="lab" className="mt-12 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl font-semibold text-ink">혈액·소변검사로 무엇을 확인하나요?</h2>
          <ExamList rows={labs} />
          <Link className={linkStyle} href="/blog/일산-갑상선-검사-초음파">갑상선 초음파와 혈액검사의 차이 →</Link>
        </section>
        <section id="preparation" className="mt-9 scroll-mt-24 rounded-2xl bg-surface p-6 md:p-8">
          <h2 className="font-serif text-2xl font-semibold text-ink">검사 전에 금식해야 하나요?</h2>
          <p className="mt-4 leading-7 text-muted">혈구검사만 받거나 갑상선 초음파를 받으실 때는 보통 금식하지 않아도 됩니다. 상복부 초음파나 공복 혈당 검사는 미리 준비해야 할 수 있습니다.</p>
          <p className="mt-3 font-semibold leading-7 text-ink">검사 전에 식사·물 섭취와 복용 중인 약에 관해 문의해 주세요. 당뇨약이나 인슐린 등은 임의로 중단하지 마세요.</p>
          <p className="mt-3 leading-7 text-muted">이전 검사 결과지나 영상, 복용 중인 약 목록을 가져오시면 상담에 도움이 됩니다.</p>
        </section>
        <section id="results" className="mx-auto mt-10 max-w-xl scroll-mt-24 text-center">
          <h2 className="font-serif text-2xl font-semibold text-ink">검사 비용과 결과 상담</h2>
          <p className="mt-3 leading-7 text-muted">검사 항목에 따라 비용과 결과 확인 시점이 다릅니다. 검사 부위와 방문 희망일을 알려주시면 준비사항과 함께 안내해 드립니다.</p>
          <ConsultationActions className="mt-5" kakaoLabel="검사 일정·비용 문의" />
        </section>
      </div>
      <GuideQuestions questions={questions} />
    </>
  );
}
