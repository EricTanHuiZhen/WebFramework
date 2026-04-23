import "../styles/header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="header-logo">🎬 BlackBuster</h1>
      <nav className="header-nav">
        <a href="/">Início</a>
        <a href="/movies">Filmes</a>
      </nav>
    </header>
  );
}

export default Header;