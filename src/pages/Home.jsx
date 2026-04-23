import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <Header />
      <main className="home-main">
        <h2 className="home-title">Bem-vindo ao <span>BlackBuster</span></h2>
        <p className="home-subtitle">Alugue os melhores filmes de onde você estiver. Simples, rápido e barato.</p>
        <Link to="/movies">
          <button className="home-button">Ver Filmes</button>
        </Link>
      </main>
      <Footer />
    </div>
  );
}

export default Home;