import type {Recommendation} from './types';
import {ClinicalTools} from './ClinicalTools';

function ClinicalParagraph({text}:{text:string}){
 const separator=text.indexOf(' — ');
 return <p>{separator>0?<><strong>{text.slice(0,separator)}</strong>{' — '+text.slice(separator+3)}</>:text}</p>;
}

export default function TopicDialog({topic,onClose}:{topic:Recommendation;onClose:()=>void}){
 return <dialog open className="topic-dialog" aria-labelledby="topic-title"><div className="topic-sheet"><div className="topic-toolbar"><button onClick={onClose}>Fechar</button></div><article className="topic-content"><span className="topic-category">{topic.category} · {topic.id}</span><h2 id="topic-title">{topic.title}</h2><p className="topic-summary">{topic.summary}</p><h3>Orientação para a prática de enfermagem</h3>{topic.details.map((item,index)=><ClinicalParagraph key={index} text={item}/>)}<h3>Precauções clínicas</h3>{topic.precautions.map(item=><ClinicalParagraph key={item} text={item}/>)}<h3>Referências</h3>{topic.references.map(ref=><p key={ref.url}><a href={ref.url} target="_blank" rel="noreferrer">{ref.title}</a></p>)}</article><ClinicalTools key={topic.id} record={topic}/></div></dialog>;
}
