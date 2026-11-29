import api from "./api";

export async function cadastrarUsuario(usuario) {
  const resposta = await api.post("/usuarios", usuario);
  return resposta.data;
}

export async function listarUsuarios() {
  const resposta = await api.get("/usuarios");
  return resposta.data;
}

export async function buscarUsuarioPorId(id) {
  const resposta = await api.get(`/usuarios/${id}`);
  return resposta.data;
}

export async function realizarLogin(credenciais) {
  const resposta = await api.post("/login", credenciais);
  return resposta.data;
}