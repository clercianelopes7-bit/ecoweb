export function obterMensagemErro(
  error,
  mensagemPadrao = "Ocorreu um erro inesperado."
) {
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "O servidor demorou para responder. Tente novamente.";
  }

  if (error.response) {
    return error.response.data?.mensagem || mensagemPadrao;
  }

  if (error.request) {
    return "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.";
  }

  return mensagemPadrao;
}

export function obterMensagemSucesso(
  dados,
  mensagemPadrao = "Operação realizada com sucesso!"
) {
  return dados?.mensagem || mensagemPadrao;
}