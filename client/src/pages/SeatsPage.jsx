import { useParams, useNavigate } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';
import '../style/SeatsPage.css';

const SeatsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, selectedSeats, toggleSeat } = useMovieStore();
  
  const movie = movies.find(m => m.imdbID === id);
  const movieTitle = movie ? movie.Title : "movie not found";

    const seats = []; 

for (let i = 1; i <= 30; i++) {
  seats.push(`Seat-${i}`); 
}
  const currentMovieSeats = selectedSeats[id] || [];

  return (
    <div className="seats-page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
      
      <h1>Select  Seats for: {movieTitle}</h1>
      
      <div className="screen">screen</div>
      
      <div className="seats-grid">
        {seats.map(seat => (
          <button 
            key={seat}
            className={`seat-btn ${currentMovieSeats.includes(seat) ? 'selected' : 'available'}`}
            onClick={() => toggleSeat(id, seat)}
          >
            {seat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SeatsPage;