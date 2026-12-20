"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Motion = { label: string; frames: string[] };

export default function PainGuidePhoto({ src, alt, motion }: {
  src: string; alt: string; motion?: Motion;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const steps = motion?.frames ?? [];
  const example = src.endsWith("/neck-arm.webp");
  return (
    <span className="my-5 block overflow-hidden rounded-2xl bg-[#eff6f2] text-center text-base text-[#154e45]">
      <span className="relative block">
        <Image src={src} alt={alt} width={1440} height={960} unoptimized className="!m-0 block h-auto w-full !rounded-none" />
        {steps.length > 0 && <span className="absolute inset-0 grid grid-cols-3">
          {steps.map((text, i) => (
            <button type="button" key={text} aria-haspopup="dialog" aria-label={`사진 ${i+1} 확대. ${text}`}
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}
              className="flex cursor-zoom-in items-start p-2 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-orange-600">
              <span className={`grid size-7 place-items-center rounded-full border border-white font-bold text-white ${example && !i ? "bg-red-800" : "bg-[#155449]"}`}>{example ? i ? "✓" : "×" : i + 1}</span>
            </button>
          ))}
        </span>}
      </span>
      <span className="block px-3 py-3 font-semibold leading-6">{motion?.label ?? alt}</span>
      {steps.length > 0 && <>
        <span className="block px-4 pb-3 text-left text-[15px] leading-6">
          {steps.map((text,i) => <span className="mb-1 flex gap-2" key={text}><b>{example ? i ? "✓" : "×" : i + 1}</b>{text}</span>)}
          <span className="mt-2 block text-center text-sm">사진을 누르면 한 장씩 크게 볼 수 있어요.</span>
        </span>
        <dialog ref={dialog} aria-label={motion?.label} className="m-auto max-h-[95dvh] w-[min(94vw,420px)] rounded-2xl bg-white p-4 text-ink backdrop:bg-black/65"
          onKeyDown={e => {
            if(e.key === "ArrowLeft" && index > 0) setIndex(index-1);
            if(e.key === "ArrowRight" && index < steps.length-1) setIndex(index+1);
          }}>
          <span className="mx-auto block aspect-[1/2] w-[min(80vw,30dvh)] overflow-hidden rounded-lg">
            <Image src={src} alt={steps[index]} width={1440} height={960} unoptimized
              className="!m-0 h-full !w-[300%] !max-w-none !rounded-none" style={{ transform: `translateX(-${index*100/3}%)` }}/>
          </span>
          <span aria-live="polite" className="my-3 block leading-6">{index+1} / {steps.length}　{steps[index]}</span>
          <span className="flex gap-2">
            <button className="min-h-11 flex-1 rounded-lg bg-surface disabled:opacity-40" type="button" disabled={!index} onClick={()=>setIndex(index-1)}>이전</button>
            <button className="min-h-11 flex-1 rounded-lg bg-surface disabled:opacity-40" type="button" disabled={index===steps.length-1} onClick={()=>setIndex(index+1)}>다음</button>
            <button className="min-h-11 flex-1 rounded-lg bg-[#155449] text-white" type="button" onClick={()=>dialog.current?.close()}>닫기</button>
          </span>
        </dialog>
      </>}
    </span>
  );
}
