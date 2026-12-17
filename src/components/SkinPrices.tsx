import { DOUBLE_LIFTING, HAIR_REMOVAL_PRICES, SHURINK_PRICES, VOLNEWMER_PRICES, SKIN_CARE_INCLUDED, skinPrice } from "@/lib/pricing";

export function LiftingPrices() {
  return <div className="space-y-6">
    <section aria-label={DOUBLE_LIFTING.name} className="rounded-2xl border border-[#ddc5cd] bg-[#fbf5f6] p-5 sm:p-7">
      <h3 className="text-2xl font-bold text-ink">{DOUBLE_LIFTING.name}</h3>
      <p className="mt-2 text-base text-muted">{DOUBLE_LIFTING.scope}</p>
      <dl className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-3 tabular-nums sm:grid sm:grid-cols-2">
        <div className="flex items-baseline gap-2 whitespace-nowrap font-bold text-[#792d44]">
          <dt className="text-xl">1회</dt>
          <dd className="text-3xl sm:text-4xl">{skinPrice(DOUBLE_LIFTING.single)}</dd>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2 text-ink">
          <dt>3회</dt>
          <dd className="text-xl font-bold">{skinPrice(DOUBLE_LIFTING.triple)}
            <span className="ml-2 inline-block text-base font-normal text-muted">회당 {skinPrice(DOUBLE_LIFTING.triple / 3)}</span>
          </dd>
        </div>
      </dl>
      <p className="mt-5 border-t border-[#ddc5cd] pt-4 text-base text-ink">더블리프팅 시술 간격 <strong className="ml-1 whitespace-nowrap">{DOUBLE_LIFTING.interval}</strong></p>
    </section>
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <table className="w-full text-left text-base tabular-nums text-ink">
        <caption className="bg-surface px-4 py-4 text-left font-bold">리프팅 단독 · 1회 시술</caption>
        <thead><tr className="border-y border-line">
          <th scope="col" className="p-3 sm:p-4">시술</th>
          <th scope="col" className="px-2 py-3 text-right">300샷</th>
          <th scope="col" className="p-3 text-right sm:p-4">600샷</th>
        </tr></thead>
        <tbody>{[SHURINK_PRICES, VOLNEWMER_PRICES].map(p => (
          <tr key={p.name} className="border-b border-line last:border-0">
            <th scope="row" className="p-3 font-semibold sm:p-4">{p.name}</th>
            <td className="whitespace-nowrap px-2 py-4 text-right text-lg">{skinPrice(p.single)}</td>
            <td className="whitespace-nowrap p-3 text-right text-lg font-bold text-[#792d44] sm:p-4">{skinPrice(p.shots600)}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
    <p className="text-base leading-relaxed text-muted">{SKIN_CARE_INCLUDED}</p>
    <p className="text-sm text-muted">모든 가격은 부가세 포함입니다.</p>
  </div>;
}

export function HairRemovalPrices() {
  return <div>
    <div className="hidden overflow-hidden rounded-2xl border border-line bg-white md:block">
      <table className="w-full text-left text-base text-black"><caption className="bg-surface p-4 text-left font-bold">남녀 공통 얼굴 레이저 제모</caption><thead><tr className="border-y border-line">{["부위", "선택", "1회", "5회", "1년 무제한"].map(h => <th key={h} scope="col" className="p-4 font-medium">{h}</th>)}</tr></thead><tbody>{HAIR_REMOVAL_PRICES.map(r => <tr key={r.area+r.option} className="border-b border-line last:border-0"><th scope="row" className="p-4 font-normal">{r.area}</th><td className="p-4">{r.option}</td>{[r.single,r.five,r.annual].map((v,i) => <td key={i} className="p-4 whitespace-nowrap">{skinPrice(v)}</td>)}</tr>)}</tbody></table>
    </div>
    <div className="grid gap-4 md:hidden">{HAIR_REMOVAL_PRICES.map(r => <div key={r.area+r.option} className="rounded-xl border border-line bg-white p-5 text-black"><h3 className="text-lg font-bold">{r.area} <span className="text-base font-normal">· {r.option}</span></h3><dl className="mt-4 space-y-3">{[["1회",r.single],["5회",r.five],["1년 무제한",r.annual]].map(([label,amount]) => <div key={label} className="flex justify-between gap-4 text-base"><dt>{label}</dt><dd>{skinPrice(Number(amount))}</dd></div>)}</dl></div>)}</div>
    <p className="mt-5 text-base leading-relaxed text-muted">케어 포함: {SKIN_CARE_INCLUDED}<br />얼굴전체는 이마 제외<br />최소 4주 간격 · 1년권은 첫 시술일부터 1년간 적용</p>
    <p className="mt-3 text-sm text-muted">모든 가격은 부가세 포함입니다.</p>
  </div>;
}
