import { CLINIC } from '@/lib/clinic';
import './research.css';
import {RESEARCH_ORIGIN,RESEARCH_CATEGORIES,RESEARCH_FOCUS,CLINIC_ORIGIN} from '@/lib/research';
export default function ResearchLayout({children}:{children:React.ReactNode}){return <div className="research-site">
  <div className="research-masthead"><a className="research-brand" href={RESEARCH_ORIGIN}>일산한의원 <strong>연구노트</strong></a><a href={CLINIC_ORIGIN}>진료 홈페이지 ↗</a></div>
  <nav className="research-nav" aria-label="연구 분야"><a href={RESEARCH_ORIGIN}>전체 연구</a>{[...RESEARCH_FOCUS,"korean" as const].map(key=>{const c=RESEARCH_CATEGORIES[key];return <a key={key} href={`${RESEARCH_ORIGIN}/category/${key}`}>{key==="korean"?"기존 한의학 연구":c.label}</a>})}<a href={`${RESEARCH_ORIGIN}/editorial`}>논문 선정 기준</a></nav>
  {children}
  <div className="research-bottom"><p>일산한의원 연구노트 · 환자의 질문에서 시작하는 논문 해설</p><a href={`${RESEARCH_ORIGIN}/editorial`}>작성·검증 기준</a><a href={`${RESEARCH_ORIGIN}/feed.xml`}>연구노트 RSS</a><a href={CLINIC.kakaoHref}>카카오톡 문의</a></div>
</div>}
