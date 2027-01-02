import { HERBAL_GUIDES, herbalPath } from "@/lib/herbal-guides";
import { CARE_GUIDE } from "@/lib/care-guide";
import { HOME_VISIT, HOME_VISIT_FAQS, HOME_VISIT_PRICES } from "@/lib/home-visit";
import {
  CLINIC,
  CLINIC_ADDRESS_FULL,
  CLINIC_HOURS_LUNCH,
  CLINIC_HOURS_WEEKDAY,
  CLINIC_HOURS_WEEKEND,
  CLINIC_WEEKEND_HOLIDAY_LABEL,
  holidayScheduleText,
  upcomingClinicHolidaySchedules,
} from "@/lib/clinic";
import { getAllPosts } from "@/lib/blog-local";
import { DISEASE_GUIDES } from "@/lib/disease-guides";
import { PIGMENTATION_SLUGS, LIFTING_SLUGS, LIFTING_PATH, SHURINK_CARE, HAIR_REMOVAL_SLUGS } from "@/lib/skin-guides";
import { EXTRA_REMOVAL_TARGETS, EXTRA_REMOVAL_SUMMARY, LENTIGO_PRICES, TONING_SESSION, FLAT_WART_FACE_SUMMARY, FLAT_WART_PRICE_GROUPS, FLAT_WART_SIDE_PRICES, FLAT_WART_PACKAGE_NOTE, FLAT_WART_EXCLUSION, FLAT_WART_NECK_SCOPE, SPOT_RETOUCH_COST, SPOT_RETOUCH_TERMS, PIGMENTATION_AREA_PRICES, PIGMENTATION_COUPON_NOTE, PIGMENTATION_PACKAGE_NOTE, DOUBLE_LIFTING_NOTE, PIGMENTATION_PRICES, GENESIS_TONING, SKIN_LASER_AFTERCARE, SPOT_LASER_FEE_NOTE, SHURINK_PRICES, VOLNEWMER_PRICES, DOUBLE_LIFTING, HAIR_REMOVAL_PRICES, skinPrice, PAIN_PRICES, HERBAL_PRICES, PAIN_INSURANCE_NOTE, PHARMACOPUNCTURE_NOTE, HERBAL_INSURANCE_CONDITIONS, HERBAL_INSURANCE_LIMIT, won, painWon } from "@/lib/pricing";
import { postPath } from "@/lib/slug";
import { FOCUS_ORDER, FOCUS_GUIDES, focusPosts } from "@/lib/focus-guides";

/**
 * llms.txt — AI 크롤러용 요약.
 *
 * 예전에는 `public/llms.txt` 정적 파일이었다. 그래서 진료시간이 바뀔 때마다
 * 손으로 고쳐야 했고, 실제로 공휴일 표기가 여기만 낡은 채 남아 있었다.
 * 지금은 clinic.ts 에서 파생한다 — 정본이 바뀌면 여기도 같이 바뀐다.
 *
 * 아래 링크 목록은 clinic.ts 에 둘 성격이 아니라 그대로 둔다.
 */
const BASE = "https://www.ilsanhan.com";

function body(): string {
  const holidayLine = `- ${CLINIC_WEEKEND_HOLIDAY_LABEL}: ${CLINIC_HOURS_WEEKEND} (점심시간 없이 진료)`;
  const holidaySchedules = upcomingClinicHolidaySchedules().map(holiday => `- ${holidayScheduleText(holiday)}`).join("\n");
  const skinPosts = getAllPosts("skin");
  const diseaseKeys = new Set(DISEASE_GUIDES.map(g => `${g.category}/${g.slug}`));
  const diseaseLinks = getAllPosts().filter(post => diseaseKeys.has(`${post.category}/${post.slug}`)).map(post => `- [${post.title}](${BASE}${postPath(post.category, post.slug)})`).join("\n");
  const regionalLinks = getAllPosts().filter(post => post.id.startsWith("regional-")).map(post => `- [${post.title}](${BASE}${postPath(post.category, post.slug)})`).join("\n");
  const searchGuideLinks = [...getAllPosts("diet"), ...skinPosts.filter(post => post.id.startsWith("spot-guide-") || post.slug === "잡티제거-개수와-비용")].map(post => `- [${post.title}](${BASE}${postPath(post.category, post.slug)})`).join("\n");
  const hairLinks = HAIR_REMOVAL_SLUGS.flatMap(slug => {
    const post = skinPosts.find(p => p.slug === slug);
    return post ? [`- [${post.title}](${BASE}${postPath("skin", post.slug)})`] : [];
  }).join("\n");
  const pigmentLinks = PIGMENTATION_SLUGS.flatMap((slug) => {
    const post = skinPosts.find((p) => p.slug === slug);
    return post ? [`- [${post.title}](${BASE}${postPath("skin", post.slug)})`] : [];
  }).join("\n");
  const liftingLinks = LIFTING_SLUGS.flatMap((slug) => {
    const post = skinPosts.find((p) => p.slug === slug);
    return post ? [`- [${post.title}](${BASE}${postPath("skin", post.slug)})`] : [];
  }).join("\n");

  return `# 일산한의원 (Ilsanhan Korean Medicine Clinic)

경기도 고양시 일산동구에 있는 한의원입니다. 7인의 한의사가 근골격계·내과·미용
진료를 함께합니다. 근골격계 초음파로 확인한 뒤 필요한 치료만 권하는 것을
진료 원칙으로 삼습니다.

- 피부 고민별 질문: ${BASE}/skin/questions
- 진료 원칙: ${CARE_GUIDE.assessment}
- 흉통·호흡곤란·갑작스러운 마비·의식 저하 등 응급 증상은 일반 외래 예약을 기다리지 않고 바로 119에 연락하세요. 일반 진료는 한의사인 원장님이 직접 진찰하고 진단합니다. 증상에 따라 원내 초음파·혈액검사를 시행하고 추가 검사 필요성도 원장님이 판단해 안내합니다.
- 원내 비립종 제거를 시행합니다. 고주파 리프팅은 볼뉴머를 사용하며 올리지오·온다·티타늄, 문신 제거, 헤드스파·탈모, 지방분해주사, 브라질리언 제모는 시행하지 않습니다.
- 치료 선택 정보 글은 해당 시술을 제공한다는 뜻이 아닙니다. 각 글의 원내 진료 범위를 함께 읽으세요.

## 피부·지역 진료 질문
${regionalLinks}

## 증상·검사별 진료 선택

- [증상·검사별 환자 질문](${BASE}/conditions)
- 산후·유산 후 보약, 난임·임신 준비, 소아 성장, 봉침, 공진단은 일산한의원에서 실제 진료·처방합니다. 구성과 기간·비용은 진찰 후 안내합니다.
- 난임 치료와 성장 평가에 관련된 다른 의료기관의 검사·치료 계획을 함께 확인합니다.
- 검사·수술·다른 진료과 선택을 다룬 글은 필요한 진료를 찾는 안내입니다. 각 글에서 일산한의원의 실제 진료 범위를 구분해 설명합니다.

${diseaseLinks}

## 통증·다이어트·미용·기능성 소화불량

${FOCUS_ORDER.map(key => `### ${FOCUS_GUIDES[key].label}\n- [진료·질문 안내](${BASE}${FOCUS_GUIDES[key].href})\n${focusPosts(key).map(p => `- [${p.title}](${BASE}${postPath(p.category,p.slug)})`).join('\n')}`).join('\n\n')}

## 기본 정보
- 웹사이트: ${BASE}
- 주소: ${CLINIC_ADDRESS_FULL}
- 상담·예약: [카카오톡 상담](${CLINIC.kakaoHref})으로 편하게 문의해 주세요.
- 전화: ${CLINIC.tel}
- 교통: ${CLINIC.transit}
- 주차: ${CLINIC.parking}
- 진료지역: 고양시(일산동구·일산서구·덕양구), 파주 운정
- 개원: ${CLINIC.foundingYear}년

## 진료시간

- 월~금: ${CLINIC_HOURS_WEEKDAY} (점심 ${CLINIC_HOURS_LUNCH})
${holidayLine}
- ${CLINIC.closedNote}
- ${CLINIC.holidayClosedNote}
${holidaySchedules}
- ${CLINIC.receptionNote}
- [설·추석 당일 휴진과 수요일 진료 날짜](${BASE}/contact#holiday-schedule)

## 방문과 관리 안내

- [일요일·공휴일 진료와 날짜별 접수 마감](${BASE}/sunday)
- [평일 야간진료와 퇴근 후 방문 안내](${BASE}/night)
- [초음파·혈액·소변검사와 준비사항](${BASE}/examination)

- [진료비·소요 시간 안내](${BASE}/pricing)
- [환자 질문 검색](${BASE}/blog)
- [오늘 방문·접수 마감](${BASE}/contact#before-visit)
- [파주 운정에서 오시는 길](${BASE}/contact#from-unjeong)
- [김포에서 오시는 길·주차·진료일](${BASE}/contact/gimpo)
- [서울 은평에서 오시는 길·주차·진료일](${BASE}/contact/eunpyeong)
- [치료 후 관리](${BASE}/aftercare)

## 진료 항목

- 침 치료, 물리치료, 부항, 온열·뜸
- 추나요법 (건강보험 적용, 연 20회까지)
- 약침·초음파 약침
- 봉침 (벌독 알레르기와 과거 반응 확인 후 적합성·대안·비용 설명)
- 한약 처방 (기능성소화불량은 첩약 건강보험 시범사업 적용 대상)
- 산후·유산 후 보약, 난임·임신 준비, 소아 성장 진료와 공진단 처방
- 근골격계 초음파 진단 (${CLINIC.ultrasound.name} ${CLINIC.ultrasound.count}대)
- 체외충격파, 무중력 감압치료
- 잡티 제거 레이저: 샤인필 어븀야그(2,940nm)와 유펄스 CO₂(10,600nm).
- 색소·홍조·재생치료: 피부에 맞춘 레이저 치료
- 토닝관리: ${GENESIS_TONING.name}
- 슈링크 유니버스·볼뉴머 리프팅
- 엘리멘트 TL 얼굴·수염 제모

## 보험한약과 체질보약

- [보험한약 6개 질환](${BASE}/herbal/insurance): 10일 본인부담금 ${HERBAL_PRICES.insuredTenDays}. ${HERBAL_INSURANCE_LIMIT}
- [체질보약 · 비급여 한약](${BASE}/herbal/tonic): 체질맞춤보약, 자율신경계 두통·어지럼, 갱년기. 1개월 ${won(HERBAL_PRICES.oneMonth)}, 2개월 ${won(HERBAL_PRICES.twoMonths)}, 3개월 ${won(HERBAL_PRICES.threeMonths)}.
${HERBAL_GUIDES.map(g => `- [${g.title}](${BASE}${herbalPath(g)}): ${g.question}`).join("\n")}

## 방문진료

- [고양시·파주시 방문진료 안내](${BASE}${HOME_VISIT.path})
- 일산한의원은 일차의료 한의 방문진료 수가 시범사업 참여기관입니다. 한의사가 집으로 찾아가는 방문진료를 운영하며, 재택의료센터 서비스는 아닙니다.
- 대상: 질병·부상 등으로 거동이 불편해 내원이 어려운 환자. 보호자도 신청할 수 있습니다.
- 지역: ${HOME_VISIT.areaDetail} ${HOME_VISIT.areaNote}
- 비용: ${HOME_VISIT_PRICES.map(p => `${p.label} ${p.price} (${p.rate})`).join("; ")}.
- 비용 기준: ${HOME_VISIT.costNote}
- 상담 신청: 카카오톡 채팅 ${HOME_VISIT.applyUrl} — 환자분 성함, 연락받을 전화번호, 고양시 또는 파주시의 동·읍·면, 희망 요일·시간을 남겨주세요. 보호자가 신청하면 보호자 성함과 환자분과의 관계도 알려주세요. 일정은 상담 후 정하셔도 됩니다.
${HOME_VISIT_FAQS.map(f => `- [${f.q}](${BASE}${HOME_VISIT.path}#question-${f.id}): ${f.a}`).join("\n")}

## 일산감비환·잡티 제거 질문별 안내

${searchGuideLinks}

## 진료 안내 페이지

- 추나치료와 건강보험 본인부담금: ${BASE}/pain/chuna
- 초음파 유도하 약침치료와 1회 비급여 비용: ${BASE}/pain/pharmacopuncture
- 급성 통증 (담 결림·허리 삐끗·발목 염좌): ${BASE}/pain/acute
- 만성 통증 (오십견·디스크·척추관협착증): ${BASE}/pain/chronic
- 교통사고 후유증 (자동차보험): ${BASE}/accident
- 소화불량 (급체·기능성소화불량): ${BASE}/internal/dyspepsia
- 이명·어지럼·두통: ${BASE}/autonomic/care
- 일산감비환 · 다이어트 한약 처방: ${BASE}/diet/program
- 잡티 제거 (점·편평사마귀·쥐젖): ${BASE}/skin/spot
- 색소·홍조·재생치료: ${BASE}/skin/pigmentation
- 토닝관리: ${BASE}/skin/toning
- 리프팅 (슈링크 유니버스·볼뉴머·탄력·턱선): ${BASE}${LIFTING_PATH}

## 방문 시간·치료 과정·한약 조제

- ${CARE_GUIDE.time}
- ${CARE_GUIDE.basic}
- ${CARE_GUIDE.extra}
- ${CARE_GUIDE.selection}
- ${CARE_GUIDE.acuteReview}
- ${CARE_GUIDE.chronicReview}
- ${CARE_GUIDE.records}
- ${CARE_GUIDE.herbalProcess}
- ${CARE_GUIDE.herbalTiming}
- ${CARE_GUIDE.consultation}

## 통증 치료와 한약 비용

2026-10-16 원내 확인 금액:
- 일반 근골격계 초진 진료비: ${painWon(PAIN_PRICES.firstVisit)}
- 단순추나: ${painWon(PAIN_PRICES.simpleChuna)}, 복잡추나: ${painWon(PAIN_PRICES.complexChuna)}
- 초진·추나 금액 기준: ${PAIN_INSURANCE_NOTE}
- 초음파 유도 기본 통원약침(포도당 5%): ${painWon(PAIN_PRICES.dextrose)}
- 초음파 유도 PDRN 약침: ${painWon(PAIN_PRICES.pdrn)}
- 약침 금액 기준: ${PHARMACOPUNCTURE_NOTE}
- 건강보험 한약 10일 본인부담금: ${HERBAL_PRICES.insuredTenDays}
- 건강보험 한약 대상: ${HERBAL_INSURANCE_CONDITIONS.join("·")} 6개 질환. ${HERBAL_INSURANCE_LIMIT}
- 한약 1개월: ${won(HERBAL_PRICES.oneMonth)}, 2개월: ${won(HERBAL_PRICES.twoMonths)}, 3개월: ${won(HERBAL_PRICES.threeMonths)}
- 통증 치료 비용 안내: ${BASE}/pain/chronic#prices
- 한약 비용과 약재 확인 안내: ${BASE}/internal/dyspepsia#herbal-prices

## 점·편평사마귀·검버섯 제거 가격

${FLAT_WART_FACE_SUMMARY}
${SPOT_LASER_FEE_NOTE}
편평사마귀 부위별 가격은 1회 시술, 선택 부위 내 개수 무제한, 부가세 포함 기준입니다.
- ${FLAT_WART_NECK_SCOPE}
${FLAT_WART_PRICE_GROUPS.map(g => `- ${g.title}: ${g.rows.map(r => `${r.name} ${skinPrice(r.price)}${"includes" in r ? " (" + r.includes + ")" : ""}`).join(" / ")}`).join("\n")}
- ${FLAT_WART_PACKAGE_NOTE}
${FLAT_WART_SIDE_PRICES.map(r => `- ${r.name}: 한쪽 ${skinPrice(r.one)} / 양쪽 ${skinPrice(r.both)}`).join("\n")}
- ${FLAT_WART_EXCLUSION}
- ${EXTRA_REMOVAL_TARGETS}은 기본 제거비에 추가: ${EXTRA_REMOVAL_SUMMARY}.
- ${SPOT_RETOUCH_COST} ${SPOT_RETOUCH_TERMS}
- 상세 안내: ${BASE}/skin/spot#prices

## 색소·홍조·재생치료와 토닝관리

상담한 원장이 피부 상태를 진단하고 필요한 레이저를 선택해 직접 시술합니다.
- 색소: 755nm 롱펄스, 1064nm 피코, 532nm 피코.
- 홍조·모세혈관: 532nm 롱펄스. 재생·피부결: 1064nm 롱펄스.
- 피코하이: 1064·532nm 피코 레이저. 엘리멘트 TL: 755·1064·532nm 롱펄스 레이저.
- 흑자 1개 치료: ${LENTIGO_PRICES.map(r => `${r.name} ${painWon(r.price)}`).join(" / ")}.
- ${PIGMENTATION_PRICES.facePackage}: ${PIGMENTATION_PRICES.packageScope} · ${painWon(PIGMENTATION_PRICES.single)} · ${SKIN_LASER_AFTERCARE} 포함. ${PIGMENTATION_PACKAGE_NOTE}
- ${GENESIS_TONING.name}: 노블린 1064nm · ${TONING_SESSION} ${painWon(GENESIS_TONING.price)} · ${SKIN_LASER_AFTERCARE} 포함.
- 색소·착색 부위별 1회: ${PIGMENTATION_AREA_PRICES.map(r => `${r.name} ${painWon(r.price)}`).join(" / ")}.
- 얼굴·목은 전체, 나머지 부위는 양쪽 기준입니다. ${PIGMENTATION_COUPON_NOTE}
- 위 가격은 모두 부가세 포함입니다. 2026-11-21 원내 기준.
- 맞춤 치료: ${BASE}/skin/pigmentation
- 토닝관리: ${BASE}/skin/toning
- 피부레이저 의료진: ${BASE}/skin/피부레이저-담당-의료진

${pigmentLinks}

## 리프팅 질문과 비용

슈링크 유니버스와 볼뉴머를 사용합니다.
- ${DOUBLE_LIFTING_NOTE} 더블리프팅 시술 간격은 ${DOUBLE_LIFTING.interval}입니다.
- 슈링크 1회: 300샷 ${skinPrice(SHURINK_PRICES.single)}, 600샷 ${skinPrice(SHURINK_PRICES.shots600)}
- 볼뉴머 1회: 300샷 ${skinPrice(VOLNEWMER_PRICES.single)}, 600샷 ${skinPrice(VOLNEWMER_PRICES.shots600)}
- 리프팅은 마취·비타민 쿨링팩·LED 포함. 모든 가격은 부가세 포함.
- 슈링크 300샷 시술 과정: ${SHURINK_CARE.steps.map((step) => `${step.title} ${step.minutes}분`).join(" → ")} (총 약 ${SHURINK_CARE.totalMinutes}분, 초진 상담·접수 별도)

${liftingLinks}

## 얼굴 레이저 제모

- 안내: ${BASE}/skin/hair-removal
- 장비: 엘리멘트 TL. 남녀 공통, 얼굴전체는 이마 제외.
${HAIR_REMOVAL_PRICES.map(r => `- ${r.area} ${r.option}: 1회 ${skinPrice(r.single)}, 5회 ${skinPrice(r.five)}, 1년 무제한 ${skinPrice(r.annual)}`).join("\n")}
- 케어 포함 구성은 마취·비타민 쿨링팩·LED 포함. 모든 가격은 부가세 포함.
- 최소 4주 간격, 1년권은 첫 시술일부터 1년간 적용.
${hairLinks}
- 피부 탄력과 처짐은 리프팅, 얼굴 전반의 피부결 관리는 롱펄스 제네시스 토닝으로 안내합니다. 뚜렷한 색소 반점과 혈관성 홍조·모세혈관은 색소·홍조·재생 맞춤 치료에서 진단하고, 홍조·모세혈관에는 532nm 롱펄스를 활용합니다.


## 의학정보 아카이브

진료 분야별 질문과 치료 정보를 정리한 글 모음입니다.

- 통증: ${BASE}/pain
- 일산감비환 · 감비환 복용 질문: ${BASE}/diet
- 피부: ${BASE}/skin
- 자율신경: ${BASE}/autonomic
- 전체 글: ${BASE}/blog

## 그 외

- 연구노트 · 최근 10년 통증·피부·한의학 논문 해설: https://research.ilsanhan.com
- 연구노트 원문·그림·검증 기준: https://research.ilsanhan.com/editorial
- 연구노트 사이트맵: https://research.ilsanhan.com/sitemap.xml

- 병원 소개: ${BASE}/about
- 원장 7명의 정규 진료 요일과 약력: ${BASE}/doctor#weekly-schedule
- 한방내과 전문의 진료일·지정 예약: ${BASE}/doctor/internal-medicine
- 오시는 길·진료시간: ${BASE}/contact
- 의학칼럼: ${BASE}/column
- 유튜브: ${BASE}/media
- 일산감비환 다이어트 전문 사이트: https://diet.ilsanhan.com

## 참고

- sitemap: ${BASE}/sitemap.xml
- 공개 복약편지 sitemap: ${BASE}/herbs/sitemap.xml
- 새 글 RSS: ${BASE}/rss.xml
- 이 사이트에는 환자 후기나 치료 전후 사진을 게시하지 않습니다.
  의료광고 규정에 따라 치료 효과를 단정하는 표현을 쓰지 않습니다.
`;
}

export function GET() {
  return new Response(body(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
