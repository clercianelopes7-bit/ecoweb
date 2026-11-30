import "./Cadastro.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import logoEcoWeb from "../assets/Logo-ecoweb.png.jpeg";
import { cadastrarUsuario } from "../services/usuarioService";
import { validarCadastro } from "../utils/validacoes";
import {
  obterMensagemErro,
  obterMensagemSucesso
} from "../utils/mensagens";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [tipoUsuario, setTipoUsuario] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (carregando) return;

    setErro("");
    setSucesso("");

    const erroValidacao = validarCadastro({
      nome,
      email,
      senha,
      confirmarSenha,
      tipoUsuario
    });

    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setCarregando(true);

    try {
      const dados = await cadastrarUsuario({
        nome: nome.trim(),
        email: email.trim().toLowerCase(),
        senha,
        tipo: tipoUsuario
      });

      setSucesso(
        obterMensagemSucesso(
          dados,
          "Cadastro realizado com sucesso!"
        )
      );

      setNome("");
      setEmail("");
      setSenha("");
      setConfirmarSenha("");
      setTipoUsuario("");

    } catch (error) {
      setErro(
        obterMensagemErro(
          error,
          "Não foi possível realizar o cadastro. Tente novamente."
        )
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="cadastro-container">
      <section className="cadastro-card">
        <img
          src={logoEcoWeb}
          alt="Logo EcoWeb"
          className="cadastro-logo"
        />

        <h1>Crie sua conta</h1>

        <p className="cadastro-subtitulo">
          Preencha os dados abaixo para se cadastrar no EcoWeb.
        </p>

        <form
          className="cadastro-form"
          onSubmit={handleSubmit}
          noValidate
          aria-busy={carregando}
        >
          <label htmlFor="nome">Nome completo</label>

          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={carregando}
          />

          <label htmlFor="email">E-mail</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={carregando}
          />

          <label htmlFor="senha">Senha</label>

          <input
            type="password"
            id="senha"
            name="senha"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            disabled={carregando}
          />

          <label htmlFor="confirmarSenha">
            Confirmar senha
          </label>

          <input
            type="password"
            id="confirmarSenha"
            name="confirmarSenha"
            placeholder="Confirme sua senha"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
            disabled={carregando}
          />

          <label htmlFor="tipoUsuario">
            Tipo de usuário
          </label>

          <select
            id="tipoUsuario"
            name="tipoUsuario"
            value={tipoUsuario}
            onChange={(e) => setTipoUsuario(e.target.value)}
            disabled={carregando}
          >
            <option value="">Selecione</option>
            <option value="usuario">Usuário</option>
            <option value="educador">Educador Ambiental</option>
            <option value="gestor">Gestor Ambiental</option>
          </select>

          {erro && (
            <p
              role="alert"
              style={{
                color: "#b91c1c",
                backgroundColor: "#fee2e2",
                padding: "12px",
                borderRadius: "8px"
              }}
            >
              {erro}
            </p>
          )}

          {sucesso && (
            <p
              role="status"
              style={{
                color: "#166534",
                backgroundColor: "#dcfce7",
                padding: "12px",
                borderRadius: "8px"
              }}
            >
              ✓ {sucesso}
            </p>
          )}

          <button
            type="submit"
            className="botao-cadastrar"
            disabled={carregando}
          >
            {carregando ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        <p className="login-link">
          Já possui uma conta?{" "}
          {carregando ? (
            <span aria-disabled="true">Entrar</span>
          ) : (
            <Link to="/login">Entrar</Link>
          )}
        </p>
      </section>
    </main>
  );
}

export default Cadastro;