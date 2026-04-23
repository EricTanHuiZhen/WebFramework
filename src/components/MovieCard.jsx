import "../styles/MovieCard.css";

function MovieCard(props) {
  return (
    <div className="movie-card">
      <img src={props.image} alt={props.title} className="movie-card-image" />
      <h3 className="movie-card-title">{props.title}</h3>
      <p className="movie-card-info">{props.genre} • {props.year}</p>
      <p className="movie-card-price">R$ {props.price.toFixed(2)}</p>
      <button className="movie-card-button">Alugar</button>
    </div>
  );
}

export default MovieCard;