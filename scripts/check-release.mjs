import {readFileSync} from 'node:fs';
const content=JSON.parse(readFileSync('src/data/content.json','utf8'));
if(!content.length)throw Error('Release blocked: no clinically approved content.');
for(const item of content){if(!item.clinicalApproval?.reviewer||!item.clinicalApproval?.date||item.clinicalApproval.version!==item.version||!item.publication||item.validation!=='revisto-clinicamente')throw Error('Release blocked: missing explicit clinical approval.');}
