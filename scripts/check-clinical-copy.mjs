import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Keep questions, citations and prior test results intact. Flag instructions
// to seek external care, including metadata and text split across inline tags.
const destination = /(?:다른|타|가까운|해당|적절한|상급|종합|대학|전문|분만|연계|시술한|치료한|진료받은|검사가가능한|시술을시행하는)?(?:병원|의료기관|진료기관|검사기관|의원|응급실|시술기관|수술기관|검진기관)|(?<!한방)(?:이비인후과|류마티스내과|소화기내과|구강내과|신경외과|정형외과|산부인과|비뇨의학과|가정의학과|성형외과|피부과|재활의학과|안과|치과|신경과|내과|외과|소아청소년과|소아과|정신건강의학과|통증의학과|응급의학과)/u;
const referral = /의뢰|(?:의료기관|병원)(?:으로|에)전원|(?:해당|적절한|다른)진료로연결/u;
const advise = /^(?:에서|에|으로|로|을|를|부터|의|와|진료|상담|검사|평가).{0,22}?(?:진찰을연결|예약하세|가세요|방문해보세요|찾으세요|찾아보세요|찾으시|연락주시|권장합|검사를권|가셔야|가시기|가십시오|방문하세요|방문해|방문하시|내원하세요|받으세요|받으셔|받아야|받도록|찾아가|가보세요|알아보세요|연락하세요|연락해|예약하세요|상담하세요|문의하세요|권합니다|권해|추천합니다|살펴보세요|살피세요|연결합|안내합|안내드|의뢰|진료가필요|평가가필요|응급진료가필요|검사가필요)/u;
function detect(line) {
  if(/https?:\/\/(?:www\.)?haeinbooboo\.com\b|일산스무살의원|일산고운세상피부과|일산왕플란트|일산서울탑치과/.test(line))return "외부 의료기관 이름 또는 링크";
  const compact=line.replace(/<[^>]*>/g,"").replace(/(?:\s|[*_]|&nbsp;|&#160;)+/gu,"");
  for(const text of compact.split(/[.?!。"\n]/u)) {
    if(referral.test(text)||/해당(?:처방|시술|수술)?기관에(?:서)?(?:직접)?(?:문의|상담|연락|예약)|검사받을(?:곳|기관)을(?:안내|설명)|(?:내과|외과|이비인후과)진찰을연결/.test(text))return text;
    for(const hit of text.matchAll(new RegExp(destination,"gu"))) {
      const before=text.slice(0,hit.index);
      if(hit[0]==="의원"&&before.endsWith("한"))continue;
      if(/한방$|한방내$|한방신경$|한방재활$|한방안이비인후$|한방부인$|한방소아$|한방신경정신$/.test(before)&&!/(?:다른|적절한|시술한|가능한)$/.test(before))continue;
      const rest=text.slice(hit.index+hit[0].length);
      if(/^(?:에서(?:이미|받은|찍은|처방받은|시작한|치료받은|진료받은|받으신|정한)|의검사결과|의진료기록|에서안내받은|에서수술한)/.test(rest))continue;
      if(advise.test(rest))return text;
    }
  }
}
for(const sample of ["이비인후과 진료를 받으세요.","가까운 의료기관에 연락하세요.","병원으로 의뢰·전원합니다.","먼저 <strong>정형외과</strong>에 가세요.","MRI 검사기관으로 의뢰합니다.","산부인과에 즉시 연락하세요.","타 병원을 방문하세요.","응급실로 가세요."])assert.ok(detect(sample),sample);
for(const sample of ["다른 병원에서 받은 검사 결과를 가져오세요.","한의원에서 원장님 진료를 받으세요.","한방내과 진료를 받으세요.","바로 119에 연락하세요.","치과 치료 후에도 상담할 수 있나요?"])assert.ok(!detect(sample),sample);
const built=process.argv.includes("--built");
const issues=[];
let checked=0;
for(const root of built?[".next/server/app"]:["content","src"]){
  for(const name of readdirSync(root,{recursive:true})){
    if(!(built?/\.html$/:/\.(?:mdx?|tsx?|jsx?|json)$/).test(name))continue;
    if(!built&&/(?:analytics-pages\.json|public-assets\.ts)$/.test(name))continue;
    const file=join(root,name);
    let text=readFileSync(file,"utf8");
    if(built)text=text.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>|<style[^>]*>[\s\S]*?<\/style>/gi,"").replace(/<\/(?:p|li|div|section|article|h[1-6]|summary)>/gi,"\n");
    checked++;
    const lines=text.split("\n");
    for(let index=0;index<lines.length;index++){
      const bad=detect(lines[index]);
      if(bad)issues.push(file+":"+(index+1)+" "+bad.slice(0,110));
    }
  }
}
assert.ok(checked>0);
console.log("진료 안내 점검",checked,"파일",issues.length,"건 확인 필요");
if(issues.length){
  console.error(issues.slice(0,25).join("\n"));
  process.exitCode=1;
}
