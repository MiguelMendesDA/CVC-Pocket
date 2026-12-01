import {readFileSync} from 'node:fs';
const content=JSON.parse(readFileSync('src/data/content.json','utf8'));
if(process.argv.includes('--review-content')){
 if(!content.length||content.some(item=>item.reviewOnly!==true||item.validation!=='pendente-de-revisao-clinica'||item.publication!==false))throw Error('Review release must contain only explicitly marked draft content.');
 console.log('Review release: draft content only; clinical publication remains blocked.');
 process.exit(0);
}
if(process.argv.includes('--final-educational')){
 if(content.length!==83||content.some(item=>item.validation!=='final-educativo'||item.publication!==true||item.details.length<3||!/^\d+\.\d+\.\d+$/.test(item.version)))throw Error('Educational release must contain all 83 authored public records.');
 console.log('Final educational release: 83 complete public topics, without a false clinical-approval claim.');
 process.exit(0);
}
if(process.argv.includes('--interface-only')){
 if(content.length)throw Error('Interface-only publication requires an empty clinical dataset.');
 console.log('Interface-only release: no clinical recommendations included.');
 process.exit(0);
}
if(!content.length)throw Error('Release blocked: no clinically approved content.');
for(const item of content){if(!item.clinicalApproval?.reviewer||!item.clinicalApproval?.date||item.clinicalApproval.version!==item.version||!item.publication||item.validation!=='revisto-clinicamente')throw Error('Release blocked: missing explicit clinical approval.');}
