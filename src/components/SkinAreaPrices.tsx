import PriceTable from "@/components/ui/PriceTable";
import Image from "next/image";
import { FLAT_WART_FACE_PRICES, FLAT_WART_PRICE_GROUPS, FLAT_WART_SIDE_PRICES, FLAT_WART_PACKAGE_NOTE, FLAT_WART_HIP_NOTE, EXTRA_REMOVAL_TARGETS, EXTRA_REMOVAL_PRICES, LENTIGO_PRICES, PIGMENTATION_PRICE_GROUPS, PIGMENTATION_AREA_PRICES, pigmentFivePrice, PIGMENTATION_PACKAGE_NOTE, PIGMENTATION_COUPON_NOTE, PIGMENTATION_PRICES, SKIN_LASER_AFTERCARE, SPOT_LASER_FEE_NOTE, SPOT_PRICE_ROWS, SPOT_PRICE_HEADERS, SPOT_PRICE_NOTE, SPOT_RETOUCH_POLICY, SPOT_RETOUCH_TERMS, skinPrice, painWon, won } from "@/lib/pricing";

const posterRevision = "764daabe";
const areaGuide = `/images/skin/flat-wart-area-guide.webp?v=${posterRevision}`;
const pricePoster = `/images/skin/flat-wart-prices-20261121.png?v=${posterRevision}`;
const posterWidth = 1350;
const posterHeight = 1910;

// Both diagram crops use the same poster download.
function AreaDiagram({ area }: { area: "face" | "body" }) {
  const [x, y, width, height] = area === "face" ? [766, 293, 152, 160] : [696, 292, 603, 507];
  return (
    <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image src={areaGuide} width={posterWidth} height={posterHeight} unoptimized
        alt={area === "face" ? "이마에서 턱선까지 보라색으로 표시한 얼굴 시술 범위" : "앞면은 앞목·가슴·복부, 뒷면은 뒷목·등·허리로 나눈 편평사마귀 시술 부위"}
        className="absolute h-auto max-w-none"
        style={{ width: `${posterWidth / width * 100}%`, left: `${-x / width * 100}%`, top: `${-y / height * 100}%` }} />
    </div>
  );
}

export function SpotRemovalPrices() {
  return <div className="space-y-6 tabular-nums [&_li>p]:text-lg" data-price-kind="flat-wart">
    <p className="rounded-xl border border-line bg-surface px-5 py-4 text-base font-semibold leading-relaxed text-ink">{SPOT_LASER_FEE_NOTE}</p>
    <section aria-label="점·편평사마귀·검버섯 기본 가격" className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="flex items-center gap-4 border-b border-line bg-surface px-5 py-4 sm:gap-6">
        <div className="w-20 shrink-0 sm:w-28"><AreaDiagram area="face" /></div>
        <div><h3 className="text-xl font-bold text-ink">점·편평사마귀·검버섯 기본 제거비</h3><p className="mt-1 text-base text-muted">첫 시술 기준 · 부가세 포함</p></div>
      </div>
      <dl className="divide-y divide-line px-5">
        {FLAT_WART_FACE_PRICES.map(row => <div key={row.name} className="flex items-baseline justify-between gap-3 py-4">
          <dt className="text-base font-medium text-ink">{row.name}</dt>
          <dd className="whitespace-nowrap text-xl font-bold text-primary">{painWon(row.price)}</dd>
        </div>)}
      </dl>
    </section>
    <section aria-label="돌출점·쥐젖·비립종 추가 비용">
      <h3 className="text-xl font-bold text-ink">돌출점·쥐젖·비립종 추가 비용</h3>
      <p className="mb-4 mt-2 text-base leading-relaxed text-muted">{EXTRA_REMOVAL_TARGETS}은 기본 제거비에 아래 금액을 더합니다. 1~4개는 개당 금액, 5개부터는 해당 구간의 합계입니다.</p>
      <PriceTable caption="제거 개수별 추가 금액" rows={EXTRA_REMOVAL_PRICES.map(row => ({ name: row.name, price: painWon(row.price) }))} />
    </section>
    <details className="rounded-xl border border-line bg-card px-5">
      <summary className="cursor-pointer py-4 text-base font-semibold text-primary">얼굴과 목을 함께 제거할 때의 기본 가격</summary>
      <div className="pb-5"><PriceTable caption="점·편평사마귀·검버섯 얼굴·목 기본 제거비" headers={SPOT_PRICE_HEADERS}
        rows={SPOT_PRICE_ROWS.map(row => ({name: row.name, price: won(row.upTo100), price2: won(row.unlimited)}))}
        note={SPOT_PRICE_NOTE} /></div>
    </details>
    <div className="pt-3"><h3 className="text-xl font-bold text-ink">편평사마귀 부위별 무제한 가격</h3>
      <p className="mt-2 text-base leading-relaxed text-muted">아래 금액은 선택한 부위의 점·편평사마귀·검버섯을 한 번에 개수 제한 없이 제거하는 비용입니다.</p>
    </div>
    <div className="grid items-start gap-5 sm:grid-cols-2">
      <figure className="mx-auto w-full max-w-sm"><AreaDiagram area="body" />
        <figcaption><a href={pricePoster} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-base font-semibold text-primary underline underline-offset-4">팔·다리까지 부위별 무제한 가격표 크게 보기</a></figcaption>
      </figure>
      {FLAT_WART_PRICE_GROUPS.map(group => (
        <PriceTable key={group.title} caption={group.title} rows={group.rows.map(row => ({ ...row, price: skinPrice(row.price) }))} />
      ))}
      <p className="rounded-xl bg-surface px-5 py-3 text-base font-semibold text-ink sm:col-span-2">{FLAT_WART_PACKAGE_NOTE}</p>
    </div>
    <div>
      <div className="overflow-hidden rounded-2xl border border-line bg-card">
        <table className="w-full text-base [&_th]:font-semibold [&_th]:px-2 [&_td]:px-2 [&_th]:py-3 [&_td]:py-3 sm:[&_th]:px-5 sm:[&_td]:px-5">
          <caption className="bg-surface px-5 py-3.5 text-left font-semibold text-ink">팔·다리·기타 부위</caption>
          <thead className="border-y border-line bg-surface text-right text-ink">
            <tr><th scope="col" className="text-left">부위</th><th scope="col">한쪽</th><th scope="col">양쪽</th></tr>
          </thead>
          <tbody className="divide-y divide-line text-right font-semibold text-primary">
            {FLAT_WART_SIDE_PRICES.map(row => (
              <tr key={row.name}>
                <th scope="row" className="text-left text-ink">{row.name}</th>
                <td className="whitespace-nowrap">{skinPrice(row.one)}</td>
                <td className="whitespace-nowrap">{skinPrice(row.both)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-base leading-relaxed text-muted">{FLAT_WART_HIP_NOTE}</p>
    </div>
    <PriceTable caption="편평사마귀 리터치 · 모든 패키지 별도" rows={[
      { name: "무제한 리터치", price: `부위별 1회 ${painWon(SPOT_RETOUCH_POLICY.perArea)}` },
      { name: "개별 병변", price: `개당 ${painWon(SPOT_RETOUCH_POLICY.perLesion)}` },
    ]} />
    <p className="text-base leading-relaxed text-muted">{SPOT_RETOUCH_TERMS} 시술 {SPOT_RETOUCH_POLICY.afterWeeks}주 이후 피부가 충분히 아문 것을 확인한 뒤 진행합니다. 무제한은 한 부위에서 한 번에 제거하는 개수를 뜻합니다.</p>
    <p className="text-base leading-relaxed text-muted">모든 금액은 부가세 포함입니다. 시술 전 진찰을 통해 병변 종류와 시술 범위를 확인한 후 진행합니다.</p>
  </div>;
}

export function PigmentationAreaPrices() {
  return <div className="space-y-5 tabular-nums [&_li>p]:text-lg" data-price-kind="pigmentation">
    <PriceTable caption="얼굴 전체 제거 패키지 · 부가세 포함" rows={[{
      name: PIGMENTATION_PRICES.facePackage,
      includes: `${PIGMENTATION_PRICES.packageScope} · ${SKIN_LASER_AFTERCARE} 포함`,
      price: painWon(PIGMENTATION_PRICES.single),
      priceNote: `5회 ${painWon(PIGMENTATION_PRICES.five)} · 회당 ${painWon(PIGMENTATION_PRICES.five / 5)}`,
    }]} />
    <PriceTable caption="흑자 1개 치료 비용 · 크기 기준" rows={LENTIGO_PRICES.map(row => ({ name: row.name, price: painWon(row.price) }))} />
    <section aria-label="색소·착색 부위별 1회 가격">
      <h3 className="text-xl font-bold text-ink">색소·착색 치료 부위별 1회 가격</h3>
      <p className="mb-4 mt-2 text-base leading-relaxed text-muted">얼굴과 목은 전체, 겨드랑이·팔·사타구니·다리는 양쪽 가격입니다. 모두 부가세 포함입니다.</p>
      <div className="space-y-4">
        {PIGMENTATION_PRICE_GROUPS.map(group => (
          <section key={group.image} className="overflow-hidden rounded-2xl border border-line bg-card">
            <h4 className="border-b border-line bg-surface px-4 py-3 text-lg font-semibold text-ink">{group.name}</h4>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] items-center gap-3 p-3 sm:gap-6 sm:p-5">
              <Image src={`/images/skin/pigment-region-${group.image}.webp`} alt={group.alt} width={group.width} height={group.height} unoptimized
                className="mx-auto h-auto max-h-56 w-auto max-w-full object-contain" />
              <dl className="divide-y divide-line">
                {group.rows.map(row => (
                  <div key={row.name} className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-3">
                    <dt className="text-base font-medium text-ink">{row.name}</dt>
                    <dd className="ml-auto whitespace-nowrap text-lg font-bold text-primary">{painWon(row.price)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>
    </section>
    <div className="rounded-xl border border-line bg-surface p-5 text-base leading-relaxed"><p className="font-semibold text-primary">{PIGMENTATION_PACKAGE_NOTE}</p><p className="mt-3 text-ink">{PIGMENTATION_COUPON_NOTE}</p></div>
    <PigmentationComparison />
  </div>;
}

function PigmentationComparison() {
  return <details className="rounded-xl border border-line bg-white p-4">
    <summary className="cursor-pointer py-2 text-base font-semibold text-primary">부위별 1회·5회 비용 비교</summary>
    <table className="mt-3 w-full text-right text-sm tabular-nums sm:text-base">
      <thead><tr><th scope="col" className="text-left">부위</th><th scope="col">1회</th><th scope="col">5회 총액</th></tr></thead>
      <tbody>{PIGMENTATION_AREA_PRICES.map(row => (
        <tr key={row.name} className="border-t border-line">
          <th scope="row" className="py-3 text-left font-medium">{row.name}</th>
          <td className="whitespace-nowrap">{painWon(row.price)}</td>
          <td className="whitespace-nowrap font-semibold">{painWon(pigmentFivePrice(row))}</td>
        </tr>
      ))}</tbody>
    </table>
  </details>;
}
