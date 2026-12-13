import type {Recommendation} from './types';
import {ClinicalTools} from './ClinicalTools';
import './reading.css';

const editorialLabels=new Set(['Consulta rápida','Avaliação','Avaliação clínica','Avaliação de enfermagem','Avaliação diária','Avaliação inicial','Intervenção','Intervenção e escalada','Execução','Preparação','Antes','Durante','Depois','Antes da utilização','Durante a utilização','Durante a manutenção','Durante o uso','Durante e depois','Aplicação','Aplicação em oncologia','Oncologia pediátrica','Oncologia','Concluir','Conclusão','Verificar','Verificação final','Critério de qualidade','Critério de segurança','Critério de sucesso','Fundamentação','Decisão de enfermagem','Cuidados imediatos','Registo e escalada','Comunicação estruturada','Comunicação urgente','Prioridade assistencial','Uso educativo']);
function readableText(text:string){
 const separator=text.indexOf(' — ');
 if(separator<0)return text;
 const label=text.slice(0,separator);
 const body=text.slice(separator+3);
 // Keep clinical concepts such as CLABSI, cuff and obstruction types as subjects.
 return editorialLabels.has(label)?body.charAt(0).toLocaleUpperCase('pt')+body.slice(1):label+': '+body;
}

export default function TopicDialog({topic,onClose}:{topic:Recommendation;onClose:()=>void}){
 const paragraphs=topic.details.map(readableText);
 const precautions=topic.precautions.map(readableText).filter(text=>!paragraphs.includes(text));
 return <dialog open className="topic-dialog" aria-labelledby="topic-title"><div className="topic-sheet"><div className="topic-toolbar"><button onClick={onClose}>Fechar</button></div><article className="topic-content"><span className="topic-category">{topic.category}</span><h2 id="topic-title">{topic.title}</h2><p className="topic-summary">{topic.summary}</p><div className="topic-reading">{paragraphs.map((text,index)=><p key={index}>{text}</p>)}</div>{precautions.length>0&&<section className="topic-essentials"><h3>Cuidados essenciais</h3>{precautions.map(text=><p key={text}>{text}</p>)}</section>}<details className="topic-references"><summary>Referências bibliográficas</summary>{topic.references.map(ref=><p key={ref.url}><a href={ref.url} target="_blank" rel="noreferrer">{ref.title}</a></p>)}</details></article><ClinicalTools key={topic.id} record={topic}/></div></dialog>;
}
