import Header from "../components/header";
import Footer from "../components/footer";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";
import "../styles/Movies.css";

function Movies() {
  return (
    <div className="movies">
      <Header />
      <main className="movies-main">
        <h2 className="movies-title">Catálogo de Filmes</h2>
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              genre={movie.genre}
              year={movie.year}
              price={movie.price}
              image={movie.image}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Movies;