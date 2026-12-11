import { responder } from "./respostas.mjs";
const casos = [
  ["Oi", {}, r=>r.texto.includes("1 —")],
  ["1", {}, r=>r.estado.curso==="designer"],
  ["qual o horário?", {"curso":"designer"}, r=>r.texto.includes("19h às 22h")],
  ["valor", {"curso":"designer"}, r=>r.texto.includes("Guia")&&!r.texto.includes("2.650")],
  ["2", {}, r=>r.estado.curso==="cidades"],
  ["quanto custa?", {"curso":"cidades"}, r=>r.texto.includes("2.650")],
  ["datas", {"curso":"cidades"}, r=>r.texto.includes("14 e 15/04")],
  ["passagem", {"curso":"cidades"}, r=>r.texto.includes("Não inclui")],
  ["passagens", {"curso":"cidades"}, r=>r.texto.includes("Não inclui")],
  ["PDF", {"curso":"cidades"}, r=>r.texto.includes("proposta-cidades-2027.pdf")],
  ["guia", {"curso":"designer"}, r=>r.texto.includes("guia-aluno-design-interiores")],
  ["quero falar com a secretaria", {}, r=>r.estado.pausado],
  ["oi", {"curso":"designer","pausado":true}, r=>r.texto===null],
  ["outros cursos", {}, r=>r.estado.pausado],
  ["vagas", {"curso":"cidades"}, r=>r.estado.pausado],
  ["senha", {"curso":"designer"}, r=>r.estado.pausado]
];
for (const [m,e,ok] of casos) { if (!ok(responder(m,e))) throw new Error("Falhou: "+m); }
console.log(casos.length+" testes aprovados");
