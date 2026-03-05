import { useParams, useNavigate } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';
import '../style/MovieDetailsPage.css';

const MovieDetailsPage = () => {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const { movies } = useMovieStore(); 

    const movie = movies.find(m => m.imdbID === id);

    if (!movie) {
        return <div className="loading-or-error">loading..</div>;
    }

    return (
        <div className="movie-details-page-root">
            <div 
                className="blurred-background" 
                style={{ backgroundImage: `url(${movie.Images})` }}
            ></div>

            <div className="page-content-wrapper">
                <header className="page-header">
                    <button className="back-to-movies-top" onClick={() => navigate('/')}>Back</button>
                    <h1>
                        {movie.Title} <span className="movie-year">({movie.Year})</span>
                    </h1>
                    <p className="pick-seats-text">Pick your seats and enjoy</p>
                </header>

                <main className="details-main-box">
                    <div className="poster-action-side">
                        <img src={movie.Images} alt={movie.Title} className="movie-poster" />
                        <button className="choose-seats-big-btn"
                         onClick={() => navigate(`/seats/${id}`)}
                        >Choose Seats</button>
                    </div>

                    <div className="info-side">
                        <div className="stats-badges-container">
                            <span className="stat-badge">IMDb: {movie.imdbRating }</span>
                            <span className="stat-badge">Votes: {movie.imdbVotes }</span>
                            <span className="stat-badge">Runtime: {movie.Runtime }</span>
                        </div>

                        <div className="story-section">
                            <h2>Story</h2>
                            <p className="story-plot-text">
                                {movie.Plot }
                            </p>
                        </div>

                        <div className="data-fields-row">
                            <div className="data-field-group">
                                <label>Movie ID</label>
                                <input type="text" value={movie.imdbID || ''} readOnly />
                            </div>
                            <div className="data-field-group">
                                <label>Year</label>
                                <input type="text" value={movie.Year || ''} readOnly />
                            </div>
                        </div>

                        <footer className="action-buttons-footer">
                            <button className="go-to-seats-btn"  onClick={() => navigate(`/seats/${id}`)}>Go to Seats</button>
                            <button className="back-to-list-btn" onClick={() => navigate('/')}>Back to list</button>
                        </footer>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MovieDetailsPage;