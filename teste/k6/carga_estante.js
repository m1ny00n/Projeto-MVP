import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:5500";

export const options = {
  stages: [
    { duration: "15s", target: 10 },
    { duration: "30s", target: 10 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
  },
};

export default function () {
  const resIndex = http.get(`${BASE_URL}/index.html`);
  check(resIndex, {
    "index status 200": (r) => r.status === 200,
    "index contem estante": (r) => r.body && r.body.includes("Minha Estante"),
  });

  const resAuth = http.get(`${BASE_URL}/auth.html`);
  check(resAuth, {
    "auth status 200": (r) => r.status === 200,
  });

  sleep(1);
}