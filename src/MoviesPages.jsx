import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import './MoviePages.css';

const supabase = createClient(
    'https://jsmveogkrimeqxsmwbkj.supabase.co', 
    'sb_publishable_Cls7qt1CdU3XKAdNN7GfkQ_GI1v5B5e'
);

const MoviesPage = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchMovies(); }, []);

    async function fetchMovies() {
        try {
            setLoading(true);
            const { data, error } = await supabase.from('imdb_scrap_data').select('*');
            if (error) throw error;
            setMovies(data);
        } catch (error) {
            console.error("Error:", error.message);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <div className="movies-container">Chargement...</div>;

    return (
        <div className="movies-container">
            <header className="header">
                <h1>Ma Cinémathèque Scrapée</h1>
                <p>Données extraites en temps réel de Supabase.</p>
            </header>

            <div className="movies-grid">
                {movies.map((movie) => (
                    <div key={movie.id} className="movie-card">
                        <div className="image-container">
                            <img 
                                src={movie.image || "https://via.placeholder.com/300x450"} 
                                alt={movie.name} 
                            />
                        </div>
                        <div className="movie-info">
                            <span className="genre-tag">{movie.genre}</span>
                            <h2 className="movie-title">{movie.name}</h2>
                            <p className="movie-creator">Par {movie.creator}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MoviesPage;