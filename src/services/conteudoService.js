import api from "./api";

export async function listarConteudos() {
  const resposta = await api.get("/conteudos");
  return resposta.data;
}

export async function buscarConteudoPorId(id) {
  const resposta = await api.get(`/conteudos/${id}`);
  return resposta.data;
}

export async function cadastrarConteudo(conteudo) {
  const resposta = await api.post("/conteudos", conteudo);
  return resposta.data;
}