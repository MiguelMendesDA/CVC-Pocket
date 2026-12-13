import {useEffect,useRef,useState} from 'react';
import {RefreshCw,X} from 'lucide-react';
import {registerSW} from 'virtual:pwa-register';
import './update-prompt.css';

export default function UpdatePrompt(){
 const [available,setAvailable]=useState(false);
 const [updating,setUpdating]=useState(false);
 const updateRef=useRef<((reloadPage?:boolean)=>Promise<void>)|null>(null);
 useEffect(()=>{
  updateRef.current=registerSW({
   immediate:true,
   onNeedRefresh:()=>setAvailable(true),
   onRegisteredSW:(_,registration)=>{
    if(!registration)return;
    const check=()=>registration.update();
    const interval=window.setInterval(check,60*60*1000);
    const onVisible=()=>{if(document.visibilityState==='visible')check()};
    document.addEventListener('visibilitychange',onVisible);
    return()=>{window.clearInterval(interval);document.removeEventListener('visibilitychange',onVisible)};
   },
   onRegisterError:(error)=>console.warn('Não foi possível verificar atualizações da PWA.',error)
  });
 },[]);
 if(!available)return null;
 const accept=async()=>{setUpdating(true);await updateRef.current?.(true)};
 return <aside className="update-prompt" role="status" aria-live="polite">
  <div className="update-prompt-icon"><RefreshCw size={18}/></div>
  <div className="update-prompt-copy"><strong>Está disponível uma nova versão</strong><span>Atualiza a CVC Pocket para utilizar as melhorias mais recentes.</span></div>
  <div className="update-prompt-actions"><button className="update-now" onClick={accept} disabled={updating}>{updating?'A atualizar…':'Atualizar agora'}</button><button className="update-later" onClick={()=>setAvailable(false)} disabled={updating}>Depois</button></div>
  <button className="update-close" onClick={()=>setAvailable(false)} aria-label="Fechar aviso de atualização" disabled={updating}><X size={16}/></button>
 </aside>;
}
