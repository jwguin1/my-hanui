/** Clinic equipment, in display order. */
export const SKIN_DEVICES = [
  { id: "shine-peel", name: "샤인필", type: "어븀야그 레이저", description: "편평사마귀·얕은 점·표피 병변 제거", href: "/skin/spot#lasers" },
  { id: "upulse", name: "유펄스", type: "CO₂ 레이저", description: "점·편평사마귀·쥐젖 제거", href: "/skin/spot" },
  { id: "element-tl", name: "엘리멘트 TL", type: "롱펄스 레이저", description: "색소·홍조·재생치료와 제모", href: "/skin/pigmentation" },
  // FineMEC 원본 https://www.finemecglobal.net/images/sub/product/nobleen2.jpg?v=260519
  { id: "nobleen", name: "노블린", type: "롱펄스 레이저", description: "1064nm 롱펄스 제네시스 토닝", href: "/skin/toning" },
  { id: "volnewmer", name: "볼뉴머", type: "고주파 RF", description: "피부 탄력 리프팅", href: "/skin/lifting" },
  { id: "picohi", name: "피코하이", type: "피코 레이저", description: "병변별 색소치료", href: "/skin/pigmentation" },
  { id: "shurink-universe", name: "슈링크 유니버스", type: "집속초음파 HIFU", description: "얼굴선 리프팅", href: "/skin/lifting" },
] as const;
export type SkinDeviceId = (typeof SKIN_DEVICES)[number]["id"];
export const TREATMENT_DEVICES = {
  spot: ["shine-peel", "upulse"], pigmentation: ["element-tl", "picohi"], toning: ["nobleen"],
  lifting: ["volnewmer", "shurink-universe"], "hair-removal": ["element-tl"],
} as const satisfies Record<string, readonly SkinDeviceId[]>;

export function deviceImage(id: SkinDeviceId) {
  return id === "nobleen" ? "/images/devices/nobleen.jpg" : "/images/devices/" + id + ".webp";
}

// 진료 카드의 대표 사진은 상세 페이지의 첫 장비와 일치해야 한다.
export function treatmentDevices(kind: keyof typeof TREATMENT_DEVICES) {
  return TREATMENT_DEVICES[kind].map(id => {
    const device = SKIN_DEVICES.find(item => item.id === id);
    if (!device) throw new Error("Unknown skin device: " + id);
    return device;
  });
}
