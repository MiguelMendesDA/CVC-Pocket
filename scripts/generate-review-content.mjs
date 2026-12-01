import {readFileSync,writeFileSync} from 'node:fs';
const inventory=JSON.parse(readFileSync('private-source/inventario.json','utf8'));
const drafts=[...JSON.parse(readFileSync('private-source/conteudos-em-revisao.json','utf8')),...JSON.parse(readFileSync('private-source/conteudos-prevencao.json','utf8'))];
const byId=new Map(drafts.map(item=>[item.id,item]));
const records=inventory.map(item=>{const draft=byId.get(item.id);return draft?{...draft,reviewOnly:true}:{id:item.id,title:item.title,category:item.category,summary:'Tema identificado no inventário. Texto original ainda não redigido.',details:[],catheterTypes:['CVC'],population:['Pediatria oncológica'],precautions:[],references:[],reviewedAt:null,version:'0.1.0',validation:'pendente-de-revisao-clinica',institutionalProtocol:true,manufacturerInstructions:false,publication:false,clinicalApproval:null,reviewOnly:true};});
writeFileSync('src/data/content.json',JSON.stringify(records,null,2)+'\n');
console.log(`Generated ${records.length} review-only records.`);
