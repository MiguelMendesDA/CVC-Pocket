import type {Recommendation} from './types';
import {ClinicalTools} from './ClinicalTools';

export default function TopicDialog({topic,onClose,onNewTab}:{topic:Recommendation;onClose:()=>void;onNewTab:()=>void}){
 return <dialog open className="topic-dialog" aria-labelledby="topic-title"><div className="topic-sheet"><div className="topic-toolbar"><button onClick={onClose}>Fechar</button><button onClick={onNewTab}>Abrir numa nova aba</button></div><article className="topic-content"><span className="topic-category">{topic.category} · {topic.id}</span><h2 id="topic-title">{topic.title}</h2><p className="topic-summary">{topic.summary}</p><h3>Conteúdo detalhado</h3>{topic.details.map((item,index)=><p key={index}>{item}</p>)}<h3>Precauções e aplicação</h3>{topic.precautions.map(item=><p key={item}>{item}</p>)}<h3>Referências</h3>{topic.references.map(ref=><p key={ref.url}><a href={ref.url} target="_blank" rel="noreferrer">{ref.title}</a></p>)}</article><ClinicalTools key={topic.id} record={topic}/></div></dialog>;
}
