// Constantes de link e marca, centralizadas.
// O repo galeno-mcp (antes protocolos-pcdt-mcp) e publico.
export const PROJECT = "galeno-mcp";
export const GITHUB_URL = "https://github.com/fabianofilho/galeno-mcp";
export const IAMED_URL = "https://iamed.cc";
export const LICENSE = "Apache-2.0";

// Familia de MCPs da IA.med (6 de 9 sao open source; ans, raciocinio-br e omnisus-ask sao privados; omnisus sem landing). SELF_SLUG marca o atual (some do rodape).
export const SELF_SLUG = "pcdt";
export const FAMILY = [
  { slug: "iamed", nome: "Base da IA.med", url: "https://iamed.cc/mcps/iamed", desc: "O que saiu de IA na medicina" },
  { slug: "anvisa", nome: "Anvisa", url: "https://iamed.cc/mcps/anvisa", desc: "Registro de medicamentos e dispositivos" },
  { slug: "radar-cfm", nome: "CFM", url: "https://iamed.cc/mcps/radar-cfm", desc: "Resoluções do CFM" },
  { slug: "pcdt", nome: "PCDTs do Ministério da Saúde", url: "https://iamed.cc/mcps/pcdt", desc: "Protocolos com a citação do trecho" },
  { slug: "ans", nome: "ANS", url: "https://iamed.cc/mcps/ans", desc: "TUSS e operadoras da ANS" },
  { slug: "raciocinio-br", nome: "Raciocínio clínico", url: "https://iamed.cc/mcps/raciocinio-br", desc: "Raciocínio clínico avaliado (experimento)" },
  { slug: "revisor-notas", nome: "Revisor de notas", url: "https://iamed.cc/mcps/revisor-notas", desc: "Revisão de notas SOAP" },
  { slug: "radar-papers", nome: "Radar de papers", url: "https://iamed.cc/mcps/radar-papers", desc: "Monitor de PubMed e medRxiv" },
];
