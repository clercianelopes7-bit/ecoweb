import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import logoEcoWeb from "../assets/Logo-ecoweb.png.jpeg";
import { realizarLogin } from "../services/usuarioService";
import { validarLogin } from "../utils/validacoes";
import {
  obterMensagemErro,
  obterMensagemSucesso
} from "../utils/mensagens";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (carregando) return;

    const erroValidacao = validarLogin({
      email,
      senha
    });

    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setErro("");
    setCarregando(true);

    try {
      const dados = await realizarLogin({
        email: email.trim().toLowerCase(),
        senha
      });

      const { id, nome, email: emailUsuario, tipo } = dados.usuario;

      localStorage.setItem(
        "usuario",
        JSON.stringify({
          id,
          nome,
          email: emailUsuario,
          tipo
        })
      );

      navigate("/dashboard", {
        replace: true,
        state: {
          mensagemSucesso: obterMensagemSucesso(
            dados,
            "Login realizado com sucesso!"
          )
        }
      });

    } catch (error) {
      setErro(
        obterMensagemErro(
          error,
          "Não foi possível realizar o login. Tente novamente."
        )
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <img
          src={logoEcoWeb}
          alt="EcoWeb"
          className="login-logo"
        />

        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
          aria-busy={carregando}
        >
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={carregando}
            />
          </div>

          <div className="login-field">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              name="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              disabled={carregando}
            />
          </div>

          {erro && (
            <p role="alert" style={{ color: "red" }}>
              {erro}
            </p>
          )}

          <button
            type="submit"
            className="btn-entrar"
            disabled={carregando}
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>

          <button
            type="button"
            className="btn-criar-conta"
            onClick={() => navigate("/cadastro")}
            disabled={carregando}
          >
            Criar conta
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;