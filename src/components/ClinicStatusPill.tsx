"use client";

import { useEffect, useState } from "react";
import { computeStatus, type Status } from "@/lib/clinic-status";

export default function ClinicStatusPill() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let timer: number;
    const update = () => {
      window.clearTimeout(timer);
      const now = new Date();
      setStatus(computeStatus(now));
      timer = window.setTimeout(update, 60_000 - (now.getTime() % 60_000));
    };
    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  const base =
    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] leading-none whitespace-nowrap";

  // 마운트 전에는 같은 크기의 자리만 잡아 레이아웃 흔들림과 hydration mismatch 를 함께 막는다
  if (!status) {
    return (
      <span className={`${base} invisible bg-surface text-muted`} aria-hidden="true">
        <span>●</span>진료 시간 확인 중
      </span>
    );
  }

  const tone = {
    open: "bg-[#E9F5F0] text-ok",
    soon: "bg-amber-50 text-amber-900",
    closed: "bg-red-50 text-red-800",
  };
  const color = status.reception ? tone[status.reception] : "bg-surface text-muted";
  return (
    <span role="status" className={`${base} ${color}`}>
      <span aria-hidden="true">●</span>
      {status.label}
    </span>
  );
}
