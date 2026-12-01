import {useEffect,useState} from 'react';
import {Activity,BookOpen,Moon,Sun,Search} from 'lucide-react';
import records from './data/content.json';
import type {Recommendation} from './types';
import MobileNav from './MobileNav';
import TopicDialog from './TopicDialog';
const pages=['Início','Conhecer os acessos','Manutenção','Prevenção','Complicações','Obstrução','Dispositivos','Periodicidades','Formação'];
const descriptions=['','Fundamentos, anatomia e seleção do dispositivo','Consulta rápida e fundamentação dos procedimentos','Infeção, contaminação e prevenção','Reconhecimento e avaliação das complicações','Aprender a distinguir causas de obstrução','Conhecer dispositivos e componentes','Comparar intervalos e condições de aplicação','Aprendizagem e avaliação de conhecimentos'];
const content=records as Recommendation[];
export default function App(){
 const initialParams=new URLSearchParams(location.search);
 const [page,setPage]=useState(initialParams.get('section')||decodeURIComponent(location.hash.slice(1))||'Início');
 const [dark,setDark]=useState(()=>{try{return localStorage.getItem('cvc-theme')==='dark'}catch{return false}});
 const [query,setQuery]=useState('');const [detail,setDetail]=useState<string|null>(initialParams.get('topic'));
 useEffect(()=>{const update=()=>{const params=new URLSearchParams(location.search);setPage(params.get('section')||decodeURIComponent(location.hash.slice(1))||'Início');setDetail(params.get('topic'));setQuery('')};addEventListener('hashchange',update);return()=>removeEventListener('hashchange',update)},[]);
 useEffect(()=>{try{localStorage.setItem('cvc-theme',dark?'dark':'light')}catch{}},[dark]);
 const go=(p:string)=>{location.hash=encodeURIComponent(p)};
 const openNewTab=()=>{if(!selected)return;const url=new URL(location.href);url.searchParams.set('section',page);url.searchParams.set('topic',selected.id);url.hash='';window.open(url.toString(),'_blank','noopener,noreferrer')};
 const matching=content.filter(r=>(page==='Início'||r.category===page)&&[r.title,r.summary,...r.catheterTypes].join(' ').toLocaleLowerCase('pt').includes(query.toLocaleLowerCase('pt')));
 const selected=matching.find(r=>r.id===detail);
 return <main className={dark?'app dark':'app'}><a className="skip" href="#main">Saltar para conteúdo</a><aside><div className="brand"><div className="mark"><Activity/></div><div><b>CVC Pocket</b><small>Conhecimento e segurança em cada acesso.</small></div></div><nav aria-label="Navegação principal">{pages.map(p=><button key={p} aria-label={p} aria-current={page===p?'page':undefined} className={page===p?'active':''} onClick={()=>go(p)}><BookOpen/>{p}</button>)}</nav><div className="aside-foot">Guia educativo independente<br/>Pediatria oncológica</div></aside><section id="main" className="content"><header><span>GUIA DE MANUTENÇÃO DE CATETERES VENOSOS CENTRAIS</span><button className="theme" onClick={()=>setDark(!dark)} aria-label="Alternar tema">{dark?<Sun/>:<Moon/>}</button></header>{page==='Início'?<><div className="hero"><div className="eyebrow">CVC POCKET <i/></div><h1>Cuidado seguro começa em cada acesso.</h1><p>Conhecimento e segurança em cada acesso.</p><div className="hero-actions"><button onClick={()=>go('Manutenção')}>Explorar manutenção</button><button className="quiet" onClick={()=>go('Formação')}>Ir para formação</button></div><div className="art" aria-hidden="true"><div className="orbit o1"/><div className="orbit o2"/><div className="device"><div className="line"/><div className="port"/></div></div></div><h2>Explora por tema</h2><div className="cards">{pages.slice(1).map((p,i)=><button className="card" onClick={()=>go(p)} key={p}><span className="card-icon"><BookOpen/></span><b>{p}</b><small>{descriptions[i+1]}</small><span className="arrow">↗</span></button>)}</div></>:<><h1>{page}</h1><p>{descriptions[pages.indexOf(page)]}</p></>}
 <MobileNav pages={pages} current={page} onNavigate={go}/>
 <div className="notice" role="status"><strong>Conteúdo educativo independente</strong><span>Este guia apoia a aprendizagem. Confirma sempre a aplicação concreta no contexto clínico, no protocolo local e nas instruções do fabricante.</span></div>
 {page!=='Início'&&<><label className="search"><Search size={18}/><span className="sr-only">Pesquisar conteúdos</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Pesquisar tema, procedimento ou dispositivo"/></label>{matching.length===0?<div className="empty"><BookOpen/><h2>{query?'Sem resultados':'Sem temas nesta área'}</h2><p>{query?'Experimenta outro termo de pesquisa.':'Esta área ainda não tem temas no inventário.'}</p></div>:<div className="cards">{matching.map(r=><button key={r.id} className="card" onClick={()=>setDetail(r.id)}><b>{r.title}</b><small>{r.summary}</small></button>)}</div>}</>}
 {selected&&<TopicDialog topic={selected} onClose={()=>setDetail(null)} onNewTab={openNewTab}/>}
 <footer><p>CVC Pocket · Projeto educativo independente</p><p>As preferências e o progresso educativo são guardados apenas neste dispositivo. Não são recolhidos dados pessoais nem registos assistenciais.</p><button className="reset" onClick={()=>{try{Object.keys(localStorage).filter(k=>k.startsWith('cvc-')).forEach(k=>localStorage.removeItem(k))}catch{}setDark(false)}}>Apagar preferências e progresso locais</button></footer></section></main>
}
