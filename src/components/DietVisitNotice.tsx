export default function DietVisitNotice() {
  return (
    <aside aria-label="다이어트 진료 변경 안내" className="mx-auto max-w-4xl px-6 pt-6">
      <div className="rounded-xl border border-line bg-surface px-5 py-4 text-center text-sm leading-6 break-keep md:text-base">
        <strong className="text-primary">비대면 다이어트 진료 종료 안내</strong>
        <p className="mx-auto mt-1 max-w-2xl [text-wrap:balance]">정부의 비대면 진료 정책이 바뀌면서 일산한의원은 2026년 12월 22일(화) 이후 다이어트 진료와 감비환 처방을 대면으로만 진행합니다.</p>
        <p className="mt-2">멀리 계신 분들께 불편을 드려 죄송합니다.</p>
        <p className="[text-wrap:balance]">오시기 전에 전화나 카카오톡으로 편하게 연락 주세요. 진료 가능한 시간을 안내해 드릴게요.</p>
      </div>
    </aside>
  );
}
