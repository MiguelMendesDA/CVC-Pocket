export interface Recommendation {
 reviewOnly?:boolean;
 id:string; title:string; category:string; summary:string; details:string[];
 catheterTypes:string[]; population:string[]; precautions:string[];
 references:{title:string;url:string;accessed:string}[];
 reviewedAt:string|null; version:string; evidenceCheckedAt?:string;
 validation:'final-educativo'|'rascunho'|'pendente-de-revisao-clinica'|'revisto-clinicamente';
 institutionalProtocol:boolean; manufacturerInstructions:boolean; publication:boolean;
 clinicalApproval:{reviewer:string;date:string;version:string}|null;
 checklist?:{moment:string;items:{id:string;text:string;rationale:string}[]}[];
 periodicity?:{device:string;interval:string;exceptions:string;conditions:string};
 device?:{manufacturer:string;model:string;french:string;lumens:string;volumes:string;material:string;verifiedAt:string};
 questions?:{id:string;kind:'quiz'|'caso'|'mito'|'dispositivo'|'complicacao';prompt:string;options:string[];correct:number;explanation:string}[];
 flashcards?:{front:string;back:string}[];
 algorithm?:{id:string;text:string;options:{label:string;next:string}[]}[];
}
