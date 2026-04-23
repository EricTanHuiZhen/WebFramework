import "../styles/MovieCard.css";

function MovieCard({ title, genre, year, price, image }) {
  return (
    <div className="movie-card">
      <img src={image} alt={title} className="movie-card-image" />
      <h3 className="movie-card-title">{title}</h3>
      <p className="movie-card-info">{genre} • {year}</p>
      <p className="movie-card-price">R$ {price.toFixed(2)}</p>
      <button className="movie-card-button">Alugar</button>
    </div>
  );
}

export default MovieCard;