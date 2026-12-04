import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:5500";

export const options = {
  stages: [
    { duration: "10s", target: 20 },
    { duration: "15s", target: 50 },
    { duration: "15s", target: 100 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.05"],
  },
};

export default function () {
  const rotas = ["/index.html", "/auth.html", "/perfil.html", "/script.js", "/style.css"];
  const rotaEscolhida = rotas[Math.floor(Math.random() * rotas.length)];
  const res = http.get(`${BASE_URL}${rotaEscolhida}`);

  check(res, {
    "resposta recebida sem erro de servidor": (r) => r.status >= 200 && r.status < 500,
  });

  sleep(0.5);
}