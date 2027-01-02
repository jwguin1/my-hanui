export type QuestionEntry = { title: string; description: string; href: string; group: string; keywords: string };

function compact(value: string) {
  return value.normalize("NFC").toLowerCase().replace(/[\s·?!.,]+/g, "");
}

// Patients use several names for the same service. Only promote a guide for a
// matching short query. Longer symptom and follow-up questions keep their context.
const direct = new Map<string, string>([
  ...["점", "점하나", "점한개", "점1개", "점제거", "점빼기", "점빼는비용", "점제거비용", "점제거가격", "편평사마귀", "잡티제거"].map((q):[string,string] => [q,"/skin/spot#prices"]),
  ...["감비환", "일산감비환", "감비환가격", "감비환비용", "감비환얼마", "다이어트", "감비환한상자"].map((q):[string,string] => [q,"/diet/program#prices"]),
  ...["교통사고", "자동차보험", "대인", "대인접수", "접수번호", "보험접수", "대인접수번호", "사고접수번호", "대인사고접수번호"].map((q):[string,string] => [q,"/accident#arrival"]),
  ...["침", "침만", "침만맞아도", "침치료", "물리치료", "침물리치료"].map((q):[string,string] => [q,"/pain"]),
  ["추나비용", "/pain/chuna"], ["추나가격", "/pain/chuna"], ["초음파약침", "/pain/pharmacopuncture"],
]);

export function findQuestions(entries: QuestionEntry[], query: string, group: string) {
  const phrase = compact(query);
  const subset = group === "전체" ? entries : entries.filter(e => e.group === group);
  if (!phrase) return subset;
  const words = query.trim().split(/\s+/).map(compact).filter(Boolean);
  const first = direct.get(phrase);
  return subset.map(entry => {
    if (first === entry.href) return { entry, score: 100 };
    const title = compact(entry.title);
    const text = compact([entry.title, entry.keywords, entry.description].join(" "));
    const score = !words.every(word => text.includes(word)) ? 0 :
      title.includes(phrase) ? 10 : words.every(word => title.includes(word)) ? 8 :
      text.includes(phrase) ? 5 : 1;
    return { entry, score };
  }).filter(hit => hit.score > 0).sort((a,b) => b.score - a.score).map(hit => hit.entry);
}
