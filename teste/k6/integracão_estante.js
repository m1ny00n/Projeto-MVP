import http from "k6/http";
import { check, group } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:5500";

export const options = {
  vus: 3,
  iterations: 5,
  thresholds: {
    http_req_failed: ["rate==0.0"],
    checks: ["rate==1.0"],
  },
};

export default function () {
  group("Integracao Autenticacao -> Estante", function () {
    const authPage = http.get(`${BASE_URL}/auth.html`);
    const authScript = http.get(`${BASE_URL}/auth.js`);

    check(authPage, {
      "auth.html carrega auth.js": (r) => r.body && r.body.includes('src="auth.js"'),
    });
    check(authScript, {
      "auth.js define mvp_livros_session": (r) => r.body && r.body.includes("mvp_livros_session"),
    });
  });

  group("Integracao Estante -> Perfil", function () {
    const indexPage = http.get(`${BASE_URL}/index.html`);
    const perfilPage = http.get(`${BASE_URL}/perfil.html`);
    const perfilScript = http.get(`${BASE_URL}/perfil.js`);

    check(indexPage, {
      "index.html carrega script.js": (r) => r.body && r.body.includes('src="script.js"'),
    });
    check(perfilPage, {
      "perfil.html carrega perfil.js": (r) => r.body && r.body.includes('src="perfil.js"'),
    });
    check(perfilScript, {
      "perfil.js acessivel (200)": (r) => r.status === 200,
    });
  });
}