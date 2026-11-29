
export function validarEmail(email) {
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return formatoEmail.test(email.trim());
}

export function validarSenha(senha) {
  if (senha.length < 8) {
    return "A senha deve ter pelo menos 8 caracteres.";
  }

  if (new TextEncoder().encode(senha).length > 72) {
    return "A senha deve ter no máximo 72 bytes.";
  }

  return "";
}

export function validarCadastro({
  nome,
  email,
  senha,
  confirmarSenha,
  tipoUsuario
}) {
  if (!nome.trim() || !email.trim() || !senha ||
      !confirmarSenha || !tipoUsuario) {
    return "Preencha todos os campos.";
  }

  if (!validarEmail(email)) {
    return "Informe um e-mail válido.";
  }

  const erroSenha = validarSenha(senha);

  if (erroSenha) {
    return erroSenha;
  }

  if (senha !== confirmarSenha) {
    return "As senhas não coincidem.";
  }

  if (!["usuario", "educador", "gestor"].includes(tipoUsuario)) {
    return "Selecione um tipo de usuário válido.";
  }

  return "";
}

export function validarLogin({ email, senha }) {
  if (!email.trim() || !senha) {
    return "Preencha o e-mail e a senha.";
  }

  if (!validarEmail(email)) {
    return "Informe um e-mail válido.";
  }

  return validarSenha(senha);
}

export function validarAcao({ descricao, impactoAmbiental }) {
  if (!descricao.trim() || !impactoAmbiental) {
    return "Preencha todos os campos obrigatórios.";
  }

  if (!["Baixo", "Médio", "Alto"].includes(impactoAmbiental)) {
    return "Selecione um impacto ambiental válido.";
  }

  return "";
}
