import Image from "next/image";
import { AUTONOMIC_FEES, painWon } from "@/lib/pricing";

const weeks = [
  [
    { image: "leg", area: "종아리", points: "족삼리 · 풍륭", alt: "무릎 아래 정강이 바깥쪽의 두 혈자리" },
    { image: "abdomen", area: "복부", points: "중완 · 천추", alt: "배꼽 위와 배꼽 양옆의 혈자리" },
  ],
  [
    { image: "neck", area: "목", points: "예풍 · 풍지", alt: "귀 뒤와 뒷머리 아래 목 주변의 혈자리" },
    { image: "head", area: "머리", points: "백회 · 태양", alt: "정수리와 관자놀이의 혈자리" },
  ],
];

export default function AutonomicPharmacopuncture() {
  return (
    <section id="pharmacopuncture" aria-labelledby="pharmacopuncture-title" className="scroll-mt-24 bg-white text-[#143d36]">
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid items-center overflow-hidden rounded-2xl bg-[#f4f7f1] sm:grid-cols-[1fr_35%]">
          <div className="p-5 sm:p-8">
            <p className="text-sm font-semibold text-[#226b55]">일산한의원 · 비급여 진료 안내</p>
            <h2 id="pharmacopuncture-title" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">자율신경 약침치료</h2>
            <h3 className="mt-6 text-lg font-semibold">이런 증상이 반복되시나요?</h3>
            <ul className="mt-2 space-y-2 leading-relaxed text-ink">
              <li>눈이 침침하거나 귀가 먹먹하고, 귀에서 소리가 나요.</li>
              <li>어지럽고 머리가 무겁거나 자주 아파요.</li>
              <li>가슴이 두근거리고 불안해서 잠들기 어려워요.</li>
            </ul>
          </div>
          <Image src="/images/autonomic/consultation.webp" alt="귀가 불편해 한쪽 귀에 손을 댄 모습" width={948} height={1101}
            sizes="(min-width: 640px) 292px, 100vw" className="h-52 w-full object-cover object-[50%_35%] sm:h-full" />
        </div>

        <div className="my-8 space-y-4 leading-[1.85] text-ink">
          <p>같은 이명이라도 밤에 누웠을 때 유난히 크게 들리는 분이 있고, 낮에도 귀가 먹먹해 대화가 힘든 분이 있습니다. 언제, 어떤 점이 가장 불편하신지 원장님께 말씀해 주세요.</p>
          <p>원장님이 혀와 맥을 보고 배를 눌러 어디가 단단하고 아픈지 확인합니다(설진·맥진·복진). 필요하면 심장이 한 번 뛸 때마다 그 간격이 얼마나 달라지는지 재는 <strong>심박변이도(HRV) 검사</strong>를 합니다. 검사 결과와 진찰 소견을 종합해 자율신경 약침이 도움이 될지 설명드립니다.</p>
          <h3 className="pt-2 text-xl font-bold text-[#143d36]">귀가 불편한데 왜 종아리부터 치료하나요?</h3>
          <p>한의학에서는 경락을 따라 귀 주변뿐 아니라 귀에서 멀리 떨어진 혈자리도 치료에 씁니다. 예를 들어 종아리의 족삼리와 풍륭을 먼저 쓰고, 이후 귀 뒤와 목 주변을 치료하기도 합니다. 이때 혈자리에 약액을 소량 주입하는 치료가 약침입니다.</p>
        </div>

        <h3 className="rounded-xl bg-[#143f38] px-3 py-4 text-center text-lg font-bold text-white sm:text-xl">2주 치료 예시 · 주 2회씩 총 4회</h3>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:gap-4">
          {weeks.map((week, index) => (
            <div key={index}>
              <h4 className="rounded-lg bg-[#e7f1eb] py-2 text-center font-bold">{index + 1}주 차</h4>
              <ol className="mt-4 grid grid-cols-2 gap-2 text-center">
                {week.map(({ image, area, points, alt }, i) => (
                  <li key={image}>
                    <p className="font-semibold">{index * 2 + i + 1}회차 {area}</p>
                    <Image src={`/images/autonomic/${image}.webp`} alt={alt} width={474} height={474}
                      sizes="(min-width: 400px) 160px, 40vw" className="mx-auto my-2 w-full max-w-40" />
                    <p className="font-bold text-[#226b55]">{points}</p>
                    {image === "neck" && <p className="mt-1 text-sm text-muted">흉쇄유돌근 주변</p>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-6 border-t border-line pt-5 leading-relaxed text-ink">
          그림은 치료 순서의 한 예입니다. 진찰 결과에 따라 혈자리와 치료 횟수는 달라질 수 있습니다. 이명 때문에 잠에서 깨셨다면 2주 동안 깬 횟수가 줄었는지 함께 확인하고, 치료를 더 이어갈지 정합니다.
        </p>

        <h3 className="mt-10 text-2xl font-bold">약침 종류와 치료비</h3>
        <p className="mt-3 leading-relaxed text-ink">영지약침은 영지버섯에서, 태반약침은 태반에서 추출한 성분을 사용합니다. 어떤 약침이 적합한지는 원장님이 진찰 후 설명드립니다.</p>
        <p className="my-4 font-semibold text-[#964120]">자율신경 약침은 비급여이며 기본 진료비는 별도입니다.</p>
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full table-fixed text-center text-sm tabular-nums sm:text-base">
            <caption className="sr-only">자율신경 약침의 횟수별 총액과 1회당 비용</caption>
            <thead className="bg-[#143f38] text-white">
              <tr>
                <th scope="col" className="w-1/4 py-3">횟수</th>
                <th scope="col">영지약침</th>
                <th scope="col">태반약침</th>
              </tr>
            </thead>
            <tbody>
              {AUTONOMIC_FEES.map(({ sessions, reishi, placenta }) => (
                <tr key={sessions} className="even:bg-[#eff5f0]">
                  <th scope="row" className="py-4">
                    {sessions}회
                    {sessions > 1 && <span className="block text-sm font-normal">({sessions / 2}주)</span>}
                  </th>
                  {[reishi, placenta].map(total => (
                    <td key={total} className="font-bold">
                      {painWon(total)}
                      {sessions > 1 && <span className="mt-1 block text-[13px] font-normal text-muted sm:text-sm">회당 {painWon(total / sessions)}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
