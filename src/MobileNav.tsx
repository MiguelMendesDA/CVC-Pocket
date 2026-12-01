import {useRef} from 'react';
import {Menu,ArrowUpRight,Activity} from 'lucide-react';

export default function MobileNav({pages,current,onNavigate}:{pages:string[];current:string;onNavigate:(page:string)=>void}){
 const menu=useRef<HTMLDetailsElement>(null);
 const close=()=>{if(menu.current){menu.current.open=false;menu.current.querySelector('summary')?.focus();}};
 return <div className="mobile-header"><a className="mobile-brand" href="#In%C3%ADcio" onClick={close}><Activity aria-hidden="true"/>CVC Pocket</a><details ref={menu} className="mobile-menu" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();close();}}}>
 <summary><Menu size={20} aria-hidden="true"/><span>Menu</span></summary>
 <nav aria-label="Navegação móvel"><div className="mobile-menu-heading">Explorar o guia</div>{pages.map(page=><button key={page} className={page===current?'active':''} aria-current={page===current?'page':undefined} onClick={()=>{onNavigate(page);close();}}><span>{page}</span><ArrowUpRight size={16} aria-hidden="true"/></button>)}</nav>
 </details></div>;
}
