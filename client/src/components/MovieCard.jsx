import { Link } from 'react-router-dom';
import '../style/MovieCard.css';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card-link">
      <div className="movie-card">
        <img src={movie.Poster} alt={movie.Title} />
        <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>
      <p>{movie.Runtime}</p>
      <p>{movie.Genre}</p>
      <p>{movie.Language}</p>
        <button className="select-button">Select Seats</button>
      </div>
    </Link>
  );
};

export default MovieCard;