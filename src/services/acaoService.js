import api from "./api";

export async function registrarAcao(acao) {
  const resposta = await api.post("/acoes", acao);
  return resposta.data;
}

export async function listarAcoes() {
  const resposta = await api.get("/acoes");
  return resposta.data;
}