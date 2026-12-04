import http from "k6/http";
import { check } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:5500";

export const options = {
  vus: 5,
  iterations: 10,
  thresholds: {
    checks: ["rate==1.0"],
  },
};

export default function () {
  const html = http.get(`${BASE_URL}/index.html`);
  const js = http.get(`${BASE_URL}/script.js`);

  check(html, {
    "regressao HTML: input nomeLivro existe": (r) => r.body && r.body.includes('id="nomeLivro"'),
    "regressao HTML: listaLivros existe": (r) => r.body && r.body.includes('id="listaLivros"'),
    "regressao HTML: abas Lendo/Quero Ler/Lidos": (r) =>
      r.body &&
      r.body.includes("mostrarLivros('Lendo')") &&
      r.body.includes("mostrarLivros('Quero Ler')") &&
      r.body.includes("mostrarLivros('Lidos')"),
  });

  check(js, {
    "regressao JS: funcoes base preservadas": (r) =>
      r.body &&
      r.body.includes("function adicionarLivro()") &&
      r.body.includes("function mostrarLivros(") &&
      r.body.includes("function excluirLivro("),
    "regressao JS: novas funcoes presentes": (r) =>
      r.body &&
      r.body.includes("function pesquisarLivros(") &&
      r.body.includes("function alternarFavorito(") &&
      r.body.includes("function obterResumoEstante("),
  });
}