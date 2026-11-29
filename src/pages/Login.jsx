
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import logoEcoWeb from "../assets/Logo-ecoweb.png.jpeg";
import { realizarLogin } from "../services/usuarioService";
import { validarLogin } from "../utils/validacoes";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const erroValidacao = validarLogin({
      email,
      senha
    });

    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }

    setErro("");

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

      navigate("/dashboard");

    } catch (error) {
      setErro(
        error.response?.data?.mensagem ||
        "Não foi possível realizar o login. Tente novamente."
      );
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
        >

          <div className="login-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            />
          </div>

          {erro && (
            <p role="alert" style={{ color: "red" }}>
              {erro}
            </p>
          )}

          <button type="submit" className="btn-entrar">
            Entrar
          </button>

          <button
            type="button"
            className="btn-criar-conta"
            onClick={() => navigate("/cadastro")}
          >
            Criar conta
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;
