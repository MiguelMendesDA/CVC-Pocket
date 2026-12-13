import {readFileSync,readdirSync,existsSync,lstatSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const excluded=new Set(['node_modules','.git','private-source','test-results','playwright-report']);
const blocked=[String.fromCharCode(73,80,79),'Instituto Portugu'+String.fromCharCode(234)+'s de Oncologia'];
const forbidden=new RegExp('\\b'+blocked[0]+'\\b|'+blocked[0]+'porto|'+blocked[1]+'|[a-z0-9._%+-]+@[a-z0-9.-]+\\.(pt|com|org)','iu');
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(e=>excluded.has(e.name)?[]:e.isDirectory()?walk(join(p,e.name)):[join(p,e.name)]);
export function auditRecord(item){
 if(!item.id||!item.title||!item.summary||!item.category||!Array.isArray(item.details)||!Array.isArray(item.references))throw Error('Incomplete content record');
 if(item.details.length<3||!item.references.length||item.details.some(p=>typeof p!=='string'||!p.trim()))throw Error('Missing clinical content: '+item.id);
 for(const ref of item.references)if(!/^https:\/\//.test(ref.url)||!ref.title||!ref.accessed)throw Error('Invalid scientific reference: '+item.id);
 if(item.reviewOnly===true){if(item.validation!=='pendente-de-revisao-clinica'||item.publication!==false)throw Error('Invalid review-only content');return;}
 if(item.validation==='final-educativo'&&item.publication===true){
  if(item.details.length<3||!/^\d+\.\d+\.\d+$/.test(item.version))throw Error('Incomplete educational record');
  if(/manual fornecido|o manual|de acordo com o fabricante|texto ainda por redigir/i.test([item.summary,...item.details].join(' ')))throw Error('Generic placeholder text: '+item.id);
  for(const ref of item.references)if(!/^https:\/\//.test(ref.url)||!ref.title||!ref.accessed)throw Error('Invalid educational reference');
  return;
 }
 if(item.validation!=='revisto-clinicamente'||item.publication!==true)throw Error('Unauthorized clinical record');
 if(!item.clinicalApproval?.reviewer||!item.clinicalApproval?.date||item.clinicalApproval.version!==item.version)throw Error('Missing explicit clinical approval');
 for(const ref of item.references)if(!/^https:\/\//.test(ref.url)||!ref.title||!ref.accessed)throw Error('Invalid scientific reference');
}
for(const f of walk('.')){
 if(lstatSync(f).isSymbolicLink())throw Error('Symbolic link forbidden: '+f);
 if(/\.pdf$/i.test(f))throw Error('Private document forbidden: '+f);
 if(/package-lock.json$|tsbuildinfo$/.test(f))continue;
 if(/\.(tsx?|m?js|json|css|svg|html|webmanifest|yml|md|txt)$/i.test(f)&&forbidden.test(readFileSync(f,'utf8')))throw Error('Restricted identity or contact: '+f);
}
const data=JSON.parse(readFileSync('src/data/content.json','utf8'));data.forEach(auditRecord);
if(existsSync('.git')){
 const history=execFileSync('git',['rev-list','--objects','--all'],{encoding:'utf8'});
 if(/private-source|\.pdf\b/i.test(history)||forbidden.test(history))throw Error('Restricted Git history');
 const tracked=execFileSync('git',['ls-files'],{encoding:'utf8'});
 if(/private-source|\.pdf\b/i.test(tracked))throw Error('Private tracked file');
}
console.log('Public files, assets and clinical authorization audited.');
