import {readFileSync} from 'node:fs';
const content=JSON.parse(readFileSync('src/data/content.json','utf8'));
if(process.argv.includes('--interface-only')){
 if(content.length)throw Error('Interface-only publication requires an empty clinical dataset.');
 console.log('Interface-only release: no clinical recommendations included.');
 process.exit(0);
}
if(!content.length)throw Error('Release blocked: no clinically approved content.');
for(const item of content){if(!item.clinicalApproval?.reviewer||!item.clinicalApproval?.date||item.clinicalApproval.version!==item.version||!item.publication||item.validation!=='revisto-clinicamente')throw Error('Release blocked: missing explicit clinical approval.');}
