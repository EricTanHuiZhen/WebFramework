import { Link } from "react-router-dom";
import "../styles/Header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="header-logo">🎬 BlackBuster</h1>
      <nav className="header-nav">
        <Link to="/">Início</Link>
        <Link to="/movies">Filmes</Link>
      </nav>
    </header>
  );
}

export default Header;