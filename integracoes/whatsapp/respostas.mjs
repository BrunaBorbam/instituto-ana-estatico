/* Piloto sem envio externo. */
export function responder(mensagem, estado={}) {
 const site="https://www.anainstitutodeeducacao.com.br",guia=site+"/assets/guia-aluno-design-interiores-2027-2028.pdf",proposta=site+"/assets/proposta-cidades-2027.pdf";
 const menu="Olá! Sou a assistente virtual do Instituto ANA de Educação. 😊\nEducação que forma. Cuidado que transforma.\n\n1 — Designer de Interiores\n2 — Curso Nacional de Identidade das Cidades\n3 — Falar com a secretaria\n\nEscolha uma opção ou escreva sua dúvida.";
 const t=String(mensagem??"").slice(0,2000).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
 let curso=["designer","cidades"].includes(estado.curso)?estado.curso:null;
 const out=(texto,extra={})=>({texto,estado:{curso,pausado:false,...extra}});
 const handoff=(motivo)=>out("Vou deixar seu atendimento com a secretaria do Instituto ANA. Nossa equipe poderá continuar por aqui no horário de atendimento. Não envie senhas nem dados bancários.",{pausado:true,motivo});
 if(estado.pausado)return {texto:null,estado:{curso,pausado:true}};
 if(/^(3|parar|sair|stop|cancelar atendimento)$/.test(t)||/\b(secretaria|atendente|humano|falar com (uma pessoa|alguem)|nao quero (receber|mensagens)|matricula\w*|desconto|boleto|pix|senha|area do aluno|reembolso|cancelamento)\b/.test(t))return handoff("atendimento humano");
 if(/\b(outros cursos|social media|trafego pago|desenho tecnico)\b/.test(t)&&!/\bdesigner\b/.test(t))return handoff("outro curso");
 if(/^1$|\b(designer|design de interiores)\b/.test(t))curso="designer";
 if(/^2$|\b(vereador(?:es)?|camara|identidade das cidades|brasilia|agentes publicos)\b/.test(t))curso="cidades";
 if(/^(menu|inicio|voltar|oi|ola|bom dia|boa tarde|boa noite)$/.test(t)||!curso)return out(menu);
 const material=curso==="designer"?guia:proposta;
 if(/\b(pdf|guia|apostilas?|material|materiais|proposta|baixar|download)\b/.test(t))return out("Material oficial para consulta e download:\n"+material);
 if(/\b(vagas?|disponibilidade|inscricao|inscricoes|inscrever|reservar)\b/.test(t))return handoff("inscrição e disponibilidade");
 if(curso==="designer"){
 if(/\b(valor|preco|investimento|parcelas?|pagamento|quanto custa|mensalidade)\b/.test(t))return out("Os planos de investimento estão no Guia Informativo do Aluno:\n"+guia+"\nA secretaria confirma as condições vigentes.");
 if(/\b(datas?|quando|inicio|horarios?|aulas?|calendario|turno|presencial|online|duracao|promob|formatura|certificad[oa])\b/.test(t))return out("Aulas presenciais às terças-feiras, das 19h às 22h, de 16/03 a 15/12/2027. Quartas-feiras: aulas gravadas e atividades conforme calendário. Promob Academic e Real Scene em março e abril de 2028; cerimônia de certificação em maio de 2028.\n"+guia);
 return out("Designer de Interiores — turma 2027–2028. Consulte o conteúdo, calendário e condições no guia oficial:\n"+guia+"\nQual informação deseja saber?");
 }
 if(/\b(valor|preco|investimento|quanto custa|pagamento|parcelas?)\b/.test(t))return out("O investimento é de R$ 2.650,00 por participante. As condições comerciais dependem de análise administrativa e formalização.\n"+proposta);
 if(/\b(datas?|quando|inicio|horarios?|calendario|etapas?|duracao|marco|abril)\b/.test(t))return out("24 horas em duas etapas.\nXangri-Lá (8h): escolha 17, 24 ou 31/03; 01, 02, 05 ou 06/04/2027, conforme confirmação da turma.\nBrasília (16h): 14 e 15/04/2027, das 9h às 18h, intervalo das 12h às 13h.\n"+proposta);
 if(/\b(inclui|incluido|incluso|hospedagem|passagem|passagens|almoco|transporte|coffee)\b/.test(t))return out("Inclui formação, apostila impressa, audiolivro, coffee breaks, transporte entre os locais das visitas em Brasília, avaliação e certificado impresso. Não inclui passagens, hospedagem, almoço em Brasília e deslocamentos de origem até o início da programação, salvo ajuste expresso.\n"+proposta);
 if(/\b(roteiro|visitas?|congresso|locais|patrimonio)\b/.test(t))return out("Roteiro previsto: Praça dos Três Poderes, Congresso Nacional, Esplanada, Catedral, Museu Nacional, Superquadra 308 Sul, Igreja Nossa Senhora de Fátima, Parque Sarah Kubitschek e Pontão do Lago Sul. Acessos e horários dependem de confirmação.\n"+proposta);
 if(/\b(certificado|certificacao|frequencia|avaliacao)\b/.test(t))return out("A certificação exige 100% de frequência nas 24 horas e atendimento às atividades avaliativas. Entrega prevista em 15/04/2027 no Pontão do Lago Sul.\n"+proposta);
 return out("Curso Nacional de Identidade das Cidades 2027: 24 horas para vereadores, assessores, servidores e lideranças públicas, em Xangri-Lá e Brasília. São 40 vagas totais previstas, sujeitas à disponibilidade.\n"+proposta+"\nQual informação deseja saber?");
}
