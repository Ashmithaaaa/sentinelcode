const BASE_URL = "http://127.0.0.1:8002";

async function post(endpoint, payload) {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 30000); // 30s timeout

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: controller.signal,
  });

  if (!res.ok) {
    throw new Error("Request failed");
  }

  return res.json();
}

export const analyzeCode = (code, language) =>
  post("/analyze", { code, language });

export const rewriteCode = (code, language) =>
  post("/rewrite", { code, language });

export const teachCode = (code, language) => post("/teach", { code, language });

export const predictCode = (code, language) =>
  post("/predict", { code, language });
