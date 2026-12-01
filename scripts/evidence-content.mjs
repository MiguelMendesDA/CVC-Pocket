import {sources} from './topic-chapters.mjs';
// Topic-specific editorial content; clinical approval is recorded separately.
const cdc={title:'CDC — prevenção de infeções associadas a cateteres: guideline de 2011, resumo atualizado em 2024',url:'https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html',accessed:'2026-12-01'};
const drug={title:'Actilyse Cathflo 2 mg — RCM, atualização de setembro de 2024',url:'https://www.medicines.org.uk/emc/product/4617/smpc',accessed:'2026-12-01'};
export const evidenceContent={
 'B-05':{summary:'A vigilância combina observação do local, sintomas da criança e integridade do sistema.',details:[
 'Consulta rápida — observar o ponto de inserção e perguntar por dor ou desconforto. Verificar humidade, descolamento, secreção e alterações da pele.',
 'Avaliação — um penso transparente permite inspeção sem desmontar a barreira. A palpação através do penso íntegro ajuda a identificar sensibilidade. A ausência de sinais externos não exclui infeção da corrente sanguínea.',
 'Perante suspeita — dor local, febre sem origem evidente ou outros sinais sugestivos justificam retirar o penso para examinar o local. A criança deve ser avaliada globalmente, incluindo evolução dos sintomas e tolerância à utilização do acesso.',
 'Participação da criança — explicar que deve comunicar qualquer dor ou sensação diferente durante a perfusão. A família pode identificar alterações precoces, mas a avaliação clínica cabe à equipa.'
 ],references:[cdc]},
 'B-07':{summary:'O penso protege a entrada do cateter; a sua substituição depende da integridade e do tipo de cobertura.',details:[
 'Consulta rápida — substituir um penso húmido, solto ou visivelmente sujo. Aguardar pela data programada nestas condições prolonga uma falha da barreira protetora.',
 'Escolha da cobertura — utilizar compressa estéril ou película transparente estéril semipermeável. Na presença de sangramento, exsudado ou transpiração importante, a compressa permite absorção até resolução.',
 'Sequência de cuidado — avaliar o local, retirar a cobertura preservando a estabilidade do cateter, realizar antissepsia, deixar secar e aplicar a nova cobertura com técnica assética. Evitar tocar no local já preparado.',
 'Periodicidade — o CDC apresenta intervalos de dois dias para compressa e até sete dias para película em CVC de curta duração. Em pediatria, o risco de deslocação durante a troca pode justificar uma decisão individual diferente. Estes intervalos pertencem à guideline de 2011; não representam uma recomendação nova de 2024.',
 'Cateter tunelizado — a necessidade de manter penso num local de saída completamente cicatrizado permanece uma questão não resolvida nessa guideline. A cicatrização, por si só, não permite concluir que todos os locais possam ficar descobertos.'
 ],references:[cdc]},
 'E-03':{summary:'A alteplase atua sobre a fibrina e pode recuperar um acesso obstruído por trombo após exclusão de outras causas.',details:[
 'Indicação — o RCM de Actilyse Cathflo 2 mg inclui a desobstrução trombótica de dispositivos venosos centrais. A apresentação de 2 mg é a especificada para esta utilização.',
 'Diagnóstico diferencial — mau posicionamento, falha mecânica, constrição por sutura, depósitos lipídicos e precipitados podem causar disfunção sem um trombo tratável. Uma dificuldade de aspiração não é, isoladamente, indicação de trombólise.',
 'Avaliação de segurança — considerar hipersensibilidade, risco de hemorragia e possibilidade de infeção no cateter. A instilação exige prescrição e avaliação clínica; a recuperação do fluxo não elimina a necessidade de investigar uma causa recorrente.',
 'Manipulação — evitar pressão excessiva na instilação e sucção vigorosa na avaliação, devido ao risco de lesão e colapso de cateteres de parede macia. A associação de heparina à alteplase na mesma instilação não é recomendada pelo RCM.'
 ],references:[drug]},
 'E-06':{summary:'A avaliação da resposta à alteplase tem momentos definidos; prolongar a permanência não deve ser uma decisão automática.',details:[
 'Primeira avaliação — após 30 minutos, avaliar a função por tentativa de aspiração de sangue. Se não houver recuperação, o percurso descrito no RCM prevê nova avaliação aos 120 minutos.',
 'Ausência de resposta — aos 120 minutos, a decisão de repetir uma instilação cabe ao prescritor. Depois de duas tentativas sem recuperação, o RCM indica considerar substituição do cateter.',
 'Recuperação — a remoção por aspiração da alteplase e dos resíduos precede a irrigação suave com solução salina. O volume de aspiração é especificado no RCM por grupos de peso e exige confirmação na execução pediátrica.',
 'Permanência prolongada — este esquema não fundamenta deixar alteplase durante a noite ou vários dias. Uma estratégia diferente requer fundamentação própria e avaliação do benefício e risco.'
 ],references:[drug]}
};
evidenceContent['B-07'].details.push('Atualização de 2026 — a OMS sugere intervalos de três dias ou mais quando se escolhe troca programada, com certeza muito baixa. A evidência desta recomendação refere-se a películas semipermeáveis íntegras e secas; não deve ser aplicada a pensos húmidos, descolados ou com compressa.');
evidenceContent['B-07'].references.push(sources.who);
evidenceContent['B-05'].precautions=['Sinais sistémicos podem exigir avaliação urgente mesmo com um local de inserção aparentemente normal.'];
evidenceContent['B-07'].precautions=['Substituir imediatamente um penso comprometido; a data programada não justifica manter humidade, sujidade ou descolamento.'];
evidenceContent['E-03'].precautions=['Alteplase não corrige migração, compressão ou precipitados e exige avaliação do risco hemorrágico.'];
evidenceContent['E-06'].precautions=['A extensão automática da permanência até 72 horas não é sustentada pelo esquema do RCM consultado.'];
