
import { deviceImage, treatmentDevices } from "@/lib/skin-devices";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/ui/FaqList";
import SkinDeviceGallery from "@/components/SkinDeviceGallery";
import ConsultationActions from "@/components/ConsultationActions";
import { categoryMetadata, CATEGORY_META, SITE_URL } from "@/lib/categories";
import { getAllPosts, toISO8601KST } from "@/lib/blog-local";
import { FLAT_WART_FACE_PRICES, GENESIS_TONING, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, TONING_SESSION, painWon } from "@/lib/pricing";
import { postPath } from "@/lib/slug";
import { postImagePath } from "@/lib/og-image";
import { articleStub, buildGraph, faqEntities, itemListNode, physicianStubs } from "@/lib/schema";

/**
 * revalidate 를 두지 않는다 = 빌드 시 정적 생성, 다음 배포까지 고정.
 *
 * 이 페이지의 데이터는 전부 레포 안의 content/*.md 다. 배포 없이는 바뀌지 않으므로
 * ISR 로 얻을 것이 없다. 반면 잃는 것은 있었다 — Next 의 stale-while-revalidate 는
 * 만료 후 첫 요청자에게 **낡은 사본을 먼저 주고** 뒤에서 재생성한다.
 * 저트래픽 사이트에서 하루 한 번 오는 크롤러는 매번 그 낡은 사본을 받는다.
 *
 * 실제로 2026-08-19 발행한 21편이 /blog 에는 보이는데 /pain 에는 안 보이는 상태가
 * 관측됐다 (X-Vercel-Cache: STALE). 같은 배포, 같은 시점이었다.
 *
 * 외부 데이터를 읽는 / · /column · /media 는 예외다 — 거긴 배포와 무관하게
 * 원본이 바뀌므로 fetch 단위 revalidate 를 그대로 둔다.
 */

export const metadata = categoryMetadata("skin");
const treatments = ([
  { slug: "spot", title: "잡티제거", summary: "점·편평사마귀·쥐젖", detail: "샤인필 어븀야그와 유펄스 CO₂ 중 적합한 장비를 안내합니다." },
  { slug: "pigmentation", title: "색소·홍조·재생치료", summary: PIGMENTATION_PRICES.facePackage, detail: `얼굴 전체 1회 ${painWon(PIGMENTATION_PRICES.single)} · ${SKIN_LASER_AFTERCARE} 포함` },
  { slug: "toning", title: GENESIS_TONING.name, summary: `${TONING_SESSION} ${painWon(GENESIS_TONING.price)}`, detail: `노블린 · ${SKIN_LASER_AFTERCARE} 포함` },
  { slug: "lifting", title: "리프팅", summary: "슈링크 유니버스·볼뉴머", detail: "턱선이나 볼 처짐이 고민이라면 부위별로 상담하세요." },
  { slug: "hair-removal", title: "제모", summary: "얼굴·수염 레이저 제모", detail: "모발 굵기와 피부색에 맞춰 진행합니다." },
] as const).map(item => {
  const device = treatmentDevices(item.slug)[0];
  return { ...item, image: deviceImage(device.id), alt: device.name + " " + device.type };
});
const questions = [
  { q: "어떤 시술을 골라야 할지 모르겠어요.", a: "처음부터 레이저 이름을 아실 필요는 없어요. 원장님이 직접 보고 점이나 편평사마귀인지, 색소나 혈관 문제인지 설명해 드립니다." },
  { q: "맞춤 치료와 토닝관리는 어떻게 다른가요?", a: "색소·홍조·재생치료는 갈색 반점, 붉은 부위, 실핏줄 등 치료할 부위에 맞춰 장비와 파장을 정합니다. 롱펄스 제네시스 토닝은 얼굴 전반의 피부결을 관리합니다." },
  { q: "가격과 시술 후 관리는 어디서 확인하나요?", a: "궁금한 시술을 누르면 시술별 가격과 구성, 시술 후 관리 방법을 확인할 수 있습니다. 여러 시술을 함께 고민하고 계시면 상담 때 알려주세요. 피부 상태와 일정을 함께 보고 순서를 정합니다." },
];

export default function SkinPage() {
  const posts = getAllPosts("skin");
  const list = itemListNode("/skin", "post-list", "피부 진료 질문", posts.map(post => {
    const path = postPath("skin", post.slug);
    const imagePath = postImagePath(post.id, post.thumbnail, CATEGORY_META.skin.ogImage);
    const image = imagePath.startsWith("http") ? imagePath : `${SITE_URL}${imagePath}`;
    return { url: `${SITE_URL}${path}`, name: post.title, image, item: articleStub({ path, headline: post.title, description: post.description, datePublished: toISO8601KST(post.date), dateModified: toISO8601KST(post.updated ?? post.date), image, author: post.author }) };
  }));
  return <div className="skin-treatment bg-[var(--bg)]">
    <JsonLd graph={buildGraph({ path: "/skin", name: "피부·레이저 | 일산한의원", description: CATEGORY_META.skin.description, image: "/images/clinic/laser-room.webp", faq: faqEntities(questions), nodes: [list, ...physicianStubs(posts.map(post => post.author)), itemListNode("/skin", "treatments", "피부·레이저 진료", treatments.map(item => ({ url: `${SITE_URL}/skin/${item.slug}`, name: item.title, image: SITE_URL + (item.slug === "hair-removal" ? "/skin/hair-removal/opengraph-image" : item.image) })))] })} />
    <header className="mx-auto max-w-6xl px-5 pb-6 pt-10 sm:px-8 sm:pt-16">
        <Link href="/" className="text-sm text-primary">일산한의원　/　피부미용</Link>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">어떤 게 신경 쓰이세요?</h1>
        <p className="mt-3 leading-7 text-muted">점인지 잡티인지 몰라도 괜찮습니다. 아래에서 비슷한 고민을 골라 보세요.</p>
      </header>
      <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
        <div className="grid grid-cols-2 gap-3 pb-10 sm:gap-7">
          {treatments.slice(0,2).map((item, i) => (
            <div key={item.slug} className="flex min-w-0 flex-col break-keep border-b border-line pb-5">
              <Link href={`/skin/${item.slug}`} className="group block">
                <Image src={!i ? "/images/clinic/laser-room.webp" : "/images/skin/analysis-hand.webp"}
                  alt={!i ? "피부 레이저 진료실" : "피부 사진을 가리키는 손과 화면 예시"} width={1280} height={i ? 853 : 960} loading="eager" unoptimized
                  className="aspect-square w-full rounded-lg object-cover object-center md:aspect-[1.62]" />
                <p className="mt-4 text-sm font-semibold text-primary">{i ? "흑자 · 주근깨 · 홍조" : "점 · 편평사마귀 · 쥐젖"}</p>
                <h2 className="mt-1 font-serif text-lg font-semibold leading-relaxed text-ink group-hover:underline sm:text-2xl">{i ? "볼에 갈색 반점이 생겼어요" : "눈가에 오돌토돌한 게 만져져요"}</h2>
                <p className="mt-2 text-base leading-7 text-muted">{i ? item.detail : <>점·편평사마귀·검버섯은 한 개에 {painWon(FLAT_WART_FACE_PRICES[0].price)}입니다. 돌출점·쥐젖·비립종은 추가 비용이 들 수 있습니다.</>}</p>
              </Link>
              <div className="mt-auto flex flex-wrap gap-x-6 pt-2 text-sm font-semibold text-primary sm:text-base">
                <Link className="py-3" href={`/skin/${item.slug}`}>{i ? "색소·홍조 진료" : "잡티 제거"} →</Link>
                <Link className="py-3 underline underline-offset-4" href={`/skin/${item.slug}#prices`}>{i ? "부위별 비용" : "제거 범위와 추가 비용"}</Link>
              </div>
            </div>
          ))}
        </div>
        <nav aria-label="피부·레이저 진료 선택" className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {treatments.slice(2).map((item) => (
          <Link key={item.slug} href={`/skin/${item.slug}`} className="group flex min-h-20 items-center gap-4 rounded-2xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-primary/60 focus-visible:outline-primary sm:min-h-36 sm:px-5 sm:py-4">
            <Image src={item.image} alt={item.alt} width={96} height={96} sizes="(min-width: 640px) 84px, 60px"
              className="h-[60px] w-[60px] shrink-0 rounded-lg object-contain sm:h-[84px] sm:w-[84px]" />
            <div className="min-w-0">
              <h2 className="text-lg font-bold leading-snug text-ink group-hover:text-primary sm:text-xl">{item.title}</h2>
              <p className="mt-0.5 text-base leading-snug text-muted">{item.summary}</p>
              <p className="mt-2 hidden text-base leading-snug text-muted sm:block">{item.detail}</p>
            </div>
          </Link>
        ))}
      </nav>
      <section className="mt-12 border-t border-line pt-10 sm:mt-16">
        <Link href="/pricing#skin" className="mb-8 inline-block font-semibold text-primary">시술별 비용 전체 보기 →</Link><h2 className="text-2xl font-bold sm:text-3xl">피부 진료에 쓰는 장비</h2>
        <p className="mb-6 mt-3 text-base leading-relaxed text-muted">점을 뺄 때와 홍조를 치료할 때 쓰는 장비가 달라요. 장비별로 어떤 시술에 쓰는지 확인해 보세요.</p>
        <SkinDeviceGallery />
      </section>
      <section className="mt-12 sm:mt-16"><h2 className="mb-6 text-2xl font-bold sm:text-3xl">진료 전 궁금한 점</h2><FaqList items={questions} /></section>
      <section className="mt-10">
        <Link href="/skin/questions" className="inline-flex min-h-11 items-center text-base font-semibold text-primary underline underline-offset-4">내 피부 고민에 맞는 질문 찾기 →</Link>
        <details className="mt-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <summary className="cursor-pointer text-base font-semibold leading-relaxed">피부 진료 질문 전체 보기 <span className="text-muted">({posts.length})</span></summary>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">{posts.map(post => <li key={post.slug} className="border-t border-line"><Link href={postPath("skin", post.slug)} className="block py-4 text-base leading-relaxed text-primary hover:underline">{post.title}</Link></li>)}</ul>
        </details>
      </section>
      <section className="mt-12 rounded-2xl bg-surface px-5 py-8 text-center sm:mt-16"><h2 className="text-2xl font-bold">피부 고민, 편하게 물어보세요.</h2><p className="mt-3 text-base leading-relaxed text-muted">고민 부위와 희망 일정을 알려주세요.</p><ConsultationActions directions className="mt-6" /></section>
    </div>
  </div>;
}
