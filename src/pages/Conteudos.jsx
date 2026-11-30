import "./Conteudos.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logoEcoWeb from "../assets/Logo-ecoweb.png.jpeg";
import { listarConteudos } from "../services/conteudoService";
import { obterMensagemErro } from "../utils/mensagens";

function Conteudos() {
  const navigate = useNavigate();
  const [conteudos, setConteudos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function buscarConteudos() {
    setCarregando(true);
    setErro("");

    try {
      const dados = await listarConteudos();

      if (!Array.isArray(dados)) {
        throw new Error("Formato de resposta inválido.");
      }

      setConteudos(dados);

    } catch (error) {
      setErro(
        obterMensagemErro(
          error,
          "Não foi possível carregar os conteúdos."
        )
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    buscarConteudos();
  }, []);

  return (
    <div className="conteudos-page">
      <header className="conteudos-header">
        <button
          type="button"
          className="menu-icon"
          onClick={() => navigate("/dashboard")}
          aria-label="Voltar ao Dashboard"
        >
          ☰
        </button>

        <div className="header-logo">
          <img src={logoEcoWeb} alt="EcoWeb" />
        </div>

        <div className="profile-icon">👤</div>
      </header>

      <main className="conteudos-container">
        <section className="conteudos-intro">
          <h1>📖 Conteúdos Educativos</h1>
          <p>Aprenda e pratique a sustentabilidade!</p>
        </section>

        <section
          className="conteudos-lista"
          aria-busy={carregando}
        >
          {carregando ? (
            <p role="status">
              Carregando conteúdos...
            </p>
          ) : erro ? (
            <div>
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

              <button
                type="button"
                onClick={buscarConteudos}
                style={{
                  backgroundColor: "#28643c",
                  color: "#ffffff",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  marginTop: "12px"
                }}
              >
                Tentar novamente
              </button>
            </div>
          ) : conteudos.length === 0 ? (
            <p>Nenhum conteúdo cadastrado ainda.</p>
          ) : (
            conteudos.map((conteudo) => (
              <article
                className="conteudo-card"
                key={conteudo.id}
              >
                <div className="conteudo-imagem reciclagem">
                  🌱
                </div>

                <div className="conteudo-info">
                  <h2>{conteudo.titulo}</h2>
                  <p>{conteudo.descricao}</p>
                </div>
              </article>
            ))
          )}
        </section>

        <section className="dica-sustentavel">
          <div className="dica-icone">🌱</div>

          <div>
            <h2>Dica Sustentável</h2>
            <p>Pequenas atitudes geram grandes impactos!</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Conteudos;