import { useEffect } from 'react';
import { useMovieStore } from '../store/useMovieStore';
import { useDebounce } from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';
import '../style/Home.css';

const Home = () => {
    const { movies, setMovies, isLoading, setLoading, searchQuery, setSearchQuery } = useMovieStore();
    const debouncedSearch = useDebounce(searchQuery, 500);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            try {
                const res = await fetch('http://localhost:5001/api/movies');
                const data = await res.json();
                setMovies(data);
            } catch (err) { console.error(err); }
            setLoading(false);
        };
        fetchMovies();
    }, []);

    const cleanMovies = movies.filter(m => m !== null && m !== undefined);

    const filteredMovies = cleanMovies.filter(m => {
        const title = (m?.Title || '').toLowerCase();
        const genre = (m?.Genre || '').toLowerCase();
        const search = (debouncedSearch || '').toLowerCase();
        return title.includes(search) || genre.includes(search);
    });

    return (
        <div className="home-container">
            <h1>Movie Night</h1>
            <p>Search a movie and pick your seats</p>

            <input
                className="search-bar"
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />

            <hr />
            <p>Showing {filteredMovies.length} results</p>
            <hr />
            {isLoading ? (
                <p>Loading...</p>
            ) : filteredMovies.length > 0 ? (
                <div className="movie-grid">
                    {filteredMovies.map(movie => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            ) : (
                <div className="no-results">
                    <h3>No movies found</h3>
                    <p>Try searching for a different title or genre.</p>
                </div>
            )}
        </div>
    );
};

export default Home;