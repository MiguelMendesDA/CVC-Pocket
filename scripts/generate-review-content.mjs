import {readFileSync,writeFileSync} from 'node:fs';
import {evidenceContent} from './evidence-content.mjs';
import {chapters} from './topic-chapters.mjs';
import {complicationChapters} from './complication-chapters.mjs';
import {chapterExpansions} from './chapter-expansions.mjs';
import {procedureContent} from './procedure-content.mjs';
import {oncologyNursing,oncologyFocus,nursingReferences} from './oncology-nursing.mjs';
const inventory=JSON.parse(readFileSync('private-source/inventario.json','utf8'));
const complete={...chapters,...complicationChapters,...evidenceContent};
const records=inventory.map(item=>{
 const chapter={...complete[item.id],...oncologyNursing[item.id]};
 if(oncologyNursing[item.id])chapter.references=nursingReferences(item.id);
 if(!chapter||chapter.details.length<3||!chapter.references.length)throw Error('Missing authored chapter: '+item.id);
 const procedure=oncologyNursing[item.id]?null:procedureContent[item.id];
 const details=oncologyNursing[item.id]?chapter.details:procedure?[...procedure,...chapter.details]:[...chapter.details,...(chapterExpansions[item.id]||[])];
 if(oncologyFocus[item.id])details.push(oncologyFocus[item.id]);
 if(['C-01','C-03','C-04','C-11','D-01'].includes(item.id)&&!chapter.references.some(r=>r.url===nursingReferences('B-21')[0].url))chapter.references.push(nursingReferences('B-21')[0]);
 return {id:item.id,title:item.title,category:item.category,...chapter,details:[...new Set(details)],
  precautions:chapter.precautions||[chapter.details.at(-1)],
  catheterTypes:['CVC'],population:['Crianças e adolescentes com doença oncológica; destinatários: enfermeiros de pediatria oncológica'],
  evidenceCheckedAt:oncologyNursing[item.id]?'2026-12-13':'2026-12-01',reviewedAt:null,version:'1.2.0',validation:'pendente-de-revisao-clinica',
  institutionalProtocol:true,manufacturerInstructions:true,publication:false,clinicalApproval:null,reviewOnly:true};
});
if(records.length!==83||new Set(records.map(r=>r.id)).size!==83)throw Error('Incomplete inventory');
writeFileSync('src/data/content.json',JSON.stringify(records,null,2)+'\n');
console.log(`Generated ${records.length} individually authored educational chapters.`);
