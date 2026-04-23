import Header from "../components/header";
import Footer from "../components/footer";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <Header />
      <main className="home-main">
        <h2 className="home-title">Bem-vindo ao <span>BlackBuster</span></h2>
        <p className="home-subtitle">Alugue os melhores filmes de onde você estiver. Simples, rápido e barato.</p>
        <a href="/movies">
          <button className="home-button">Ver Filmes</button>
        </a>
      </main>
      <Footer />
    </div>
  );
}

export default Home;