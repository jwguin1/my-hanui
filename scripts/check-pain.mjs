// node scripts/check-pain.mjs     BASE가 있으면 실제 HTML, 상담 주소와 사진까지 확인한다.
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import matter from "gray-matter";
import { PAIN_GROUP_ORDER, PAIN_GROUP_POSTS, PAIN_GROUP_IDS } from "../src/lib/pain-groups.ts";
import { PAIN_PRICES, painWon } from "../src/lib/pricing.ts";
import { postPath } from "../src/lib/slug.ts";

const json = path => JSON.parse(readFileSync(path, "utf8"));
const related = json("src/lib/pain-related.json");
const motions = json("src/lib/pain-photos.json");
const items = new Map();
const images = new Set();
const titles = new Set();
const slugs = PAIN_GROUP_ORDER.flatMap(name => PAIN_GROUP_POSTS[name]);
const sections = PAIN_GROUP_ORDER.filter(n => PAIN_GROUP_IDS[n] !== "accident");
const regions = sections.filter(n=>!["care","daily","jaw","sleepcare","treatment"].includes(PAIN_GROUP_IDS[n]));
assert.deepEqual(regions.map(n=>PAIN_GROUP_IDS[n]), ["neck","shoulder","elbow","hand","back","hip","knee","ankle"]);
assert.equal(slugs.length,new Set(slugs).size);
for (const file of readdirSync("content/pain").filter(f=>f.endsWith(".md"))) {
  const {data,content} = matter(readFileSync("content/pain/"+file,"utf8"));
  if (data.status==="under_review" || data.published===false) {
    assert(!slugs.includes(data.slug),file);
    continue;
  }
  assert(!items.has(data.slug) && slugs.includes(data.slug),file);
  items.set(data.slug,{data, content});
}
assert.equal(items.size,slugs.length);
const questions = sections.flatMap(n=>PAIN_GROUP_POSTS[n]);
assert.equal(questions.length,221);
const clinicPhotos = new Map([["일반-침치료만-받아도","/images/clinic/acupuncture.webp"],["신경치료-일반약침-차이","/images/clinic/ultrasound.webp"]]);
for(const [slug,post] of items)assert(post.content.includes("]("+(clinicPhotos.get(slug)??"/images/pain-guide/")),slug);
assert.deepEqual(Object.keys(related).sort(),questions.slice().sort());
for (const key of questions) {
  const {data,content} = items.get(key);
  assert(!titles.has(data.title),key);
  titles.add(data.title);
  assert(!/AI 예시|AI로 만든 예시 이미지|인공지능으로|개별 진단을 대신|119(?!에 연락하세요)|정형외과|타 병원|\.html#|@@|undefined|원내 검토용/.test(data.title + data.description + content),key);
  assert.ok(related[key].length>=2,key);
  assert.equal(new Set([key,...related[key]]).size,1+related[key].length,key);
  for(const target of related[key])assert(questions.includes(target),target);
  for(const [,target] of content.matchAll(/\]\(\/pain\/([^#)]+)\)/g))assert(items.has(decodeURIComponent(target)),target);
  for(const [,alt,path] of content.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
    assert(alt.length > 5 && (path.startsWith("/images/pain-guide/") || path===clinicPhotos.get(key)),key);
    images.add(path);
    assert(readFileSync("public"+path).length>1000,path);
  }
}
for(const key of ["다리만-저릴때-허리디스크","허리디스크-침치료-원리","척추관협착증-걸을때-다리저림"]) {
  assert(items.get(key).content.includes("초음파 유도 신경치료"),key);
}
for(const [key,photo] of Object.entries(motions)){
  assert(images.has("/images/pain-guide/"+key+".webp") && [0,3].includes(photo.frames.length),key);
}
for(const name of regions)assert(PAIN_GROUP_POSTS[name].some(s=>items.get(s).content.includes("![")),name);
console.log(regions.length,"regions",questions.length,"questions",images.size,"photos",questions.reduce((n,k)=>n+related[k].length,0),"related links");
const shortcuts = json("src/lib/pain-shortcuts.json");
const extra = json("src/lib/clinic-patient-questions.json");
const linked = ["/pain/acute","/pain/chronic"];
const allPics = new Set(images);
for(const {content} of items.values())for(const [,path] of content.matchAll(/!\[.*?\]\((.*?)\)/g))allPics.add(path);
for (const path of linked) for (const group of extra[path]) for (const item of group.items) {
  assert(item.photo?.alt && item.photo?.name,item.id);
  allPics.add("/images/pain-guide/"+item.photo.name+".webp");
}
for(const path of allPics)assert(readFileSync("public"+path).length>1000,path);
assert.equal(Object.keys(shortcuts).length,193);
assert.equal(new Set(Object.values(shortcuts)).size,193);
for(const slug of Object.values(shortcuts))assert(questions.includes(slug),slug);
console.log(items.size,"illustrated posts,",allPics.size,"photos overall,",Object.keys(shortcuts).length,"SMS paths");
if(process.env.BASE){
  const get=async path=>{
    const response=await fetch(new URL(path,process.env.BASE),{signal:AbortSignal.timeout(25000)});
    assert.equal(response.status,200,path);
    return response;
  };
  const readable = html => html.split("</main>")[0].replace(/href="(\/pain\/[^"]+)"/g,(_,path)=>'href="'+decodeURI(path)+'"');
  const hub=readable(await (await get("/pain")).text());
  for(const name of sections) assert(hub.includes('id="'+PAIN_GROUP_IDS[name]+'"'),name);
  const check=async key=>{
    const {data}=items.get(key);
    assert(hub.includes("/pain/"+key) && hub.includes(data.title),key);
    const html=await (await get(postPath("pain",key))).text();
    const screen=readable(html);
    assert(screen.includes(data.title) && screen.includes("<article"),key);
    assert(!screen.includes("tel:119") && !screen.includes("개별 진단을 대신"), key);
    for(const n of related[key])assert(screen.includes("/pain/"+n),n);
    if(!["손에-힘이-빠질때","다리힘-발끝이-끌릴때"].includes(key)){
      for(const match of ["tel:031-976-7706","pf.kakao.com/_eXXun/chat","/pricing#pain","/pain/acute#visit-guide","예약하신 분은 문자로 안내받은 날짜를 확인하세요.", "진료시간에 담당 원장님과 상담을 연결해 드립니다."])assert(screen.includes(match),key+" "+match);
    }
    for(const [,path] of items.get(key).content.matchAll(/!\[.*?\]\((.*?)\)/g)) assert(screen.includes(path),path);
  };
  for(let i=0;i<questions.length;i+=4)await Promise.all(questions.slice(i,i+4).map(check));
  for (const path of linked) {
    const html=readable(await (await get(path)).text());
    for(const group of extra[path])for(const item of group.items)assert(html.includes(item.photo.name+".webp") && html.includes(item.q),item.id);
  }
  for(const slug of slugs.filter(n=>!questions.includes(n))) {
    const html=readable(await (await get(postPath("pain",slug))).text());
    assert(html.includes("/images/pain-guide/daily-"),slug);
  }
  // 상세 가격은 치료별 대표 페이지와 진료비에서 같은 정본으로 검증한다.
  const fees = [
    ["/pain/chuna", [PAIN_PRICES.simpleChuna, PAIN_PRICES.complexChuna]],
    ["/pain/pharmacopuncture", [PAIN_PRICES.dextrose, PAIN_PRICES.pdrn]],
  ];
  const main = async path => readable(await (await get(path)).text()).split("<main")[1];
  const pricing = await main("/pricing");
  for(const [path, amounts] of fees){
    const body = await main(path);
    for(const n of amounts){
      assert(body.includes(painWon(n)) && pricing.includes(painWon(n)), path+" "+n);
    }
    for(const target of ['id="prices"', '/doctor#weekly-schedule', '/contact#visit-date', '/pricing#pain']){
      assert(body.includes(target), path+" "+target);
    }
    for(const source of ["/", "/pain", ...linked, "/treatment", "/accident", "/pricing", "/pain/일반-침치료만-받아도", "/pain/목통증-추나-약침"]){
      assert((await main(source)).includes('href="'+path+'"'), source+" → "+path);
    }
  }
  const crash = await main("/accident");
  for(const term of ["대인 사고 접수번호","신분증","지급보증","19:30","15:30","바로 119에 연락하세요"])assert(crash.includes(term),term);
  assert(!crash.includes("치료와 네.") && !crash.includes(">0원<"));
  for(const [code,slug] of Object.entries(shortcuts)) {
    const response=await get("/go/"+code);
    assert.equal(decodeURI(new URL(response.url).pathname),"/pain/"+slug);
    assert(readable(await response.text()).includes(items.get(slug).data.title),code);
  }
  for(const path of allPics){
    const response=await get(path);
    assert.match(response.headers.get("content-type"),/image\/webp/);
    assert((await response.arrayBuffer()).byteLength>1000,path);
  }
  console.log("PASS",process.env.BASE);
}
