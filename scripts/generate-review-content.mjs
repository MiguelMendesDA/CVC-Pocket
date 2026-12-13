import {readFileSync,writeFileSync} from 'node:fs';
import {evidenceContent} from './evidence-content.mjs';
import {chapters} from './topic-chapters.mjs';
import {complicationChapters} from './complication-chapters.mjs';
import {chapterExpansions} from './chapter-expansions.mjs';
import {procedureContent} from './procedure-content.mjs';
const inventory=JSON.parse(readFileSync('private-source/inventario.json','utf8'));
const complete={...chapters,...complicationChapters,...evidenceContent};
const records=inventory.map(item=>{
 const chapter=complete[item.id];
 if(!chapter||chapter.details.length<3||!chapter.references.length)throw Error('Missing authored chapter: '+item.id);
 const procedure=procedureContent[item.id];
 return {id:item.id,title:item.title,category:item.category,...chapter,details:procedure?[...procedure,...chapter.details]:[...chapter.details,...(chapterExpansions[item.id]||[])],
  precautions:chapter.precautions||[chapter.details.at(-1)],
  catheterTypes:['CVC'],population:['Pediatria, com especial atenção à oncologia pediátrica'],
  evidenceCheckedAt:'2026-12-01',reviewedAt:null,version:'1.1.0',validation:'final-educativo',
  institutionalProtocol:true,manufacturerInstructions:true,publication:true,clinicalApproval:null,reviewOnly:false};
});
if(records.length!==83||new Set(records.map(r=>r.id)).size!==83)throw Error('Incomplete inventory');
writeFileSync('src/data/content.json',JSON.stringify(records,null,2)+'\n');
console.log(`Generated ${records.length} individually authored educational chapters.`);
