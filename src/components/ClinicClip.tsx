const clips = {
  rooms: { label: "물리치료실 둘러보기", caption: "치료대와 물리치료 기기가 놓인 원내 공간입니다.", seconds: 6 },
  ultrasound: { label: "초음파 유도하 약침", caption: "초음파 탐촉자와 바늘을 대는 모습에 이어 초음파 화면이 나옵니다.", seconds: 5 },
};

export default function ClinicClip({ name }: { name: keyof typeof clips }) {
  const clip = clips[name];
  return <figure className="mx-auto w-full max-w-md">
    <video controls muted playsInline preload="none" poster={`/visit-media/${name}.webp`}
      aria-label={clip.label + " 무음 영상"} width={name === "rooms" ? 446 : 462} height={name === "rooms" ? 326 : 330}
      className="block w-full rounded-xl bg-stone-100" src={`/visit-media/${name}.mp4`} />
    <figcaption className="mt-3 text-sm leading-6 text-muted">
      <span className="block font-semibold text-primary">{clip.label} · {clip.seconds}초 · 무음</span>{clip.caption}
    </figcaption>
  </figure>;
}
