import { useState } from 'react';
import './MovieCard.css';
import { useFavouriteContext } from '../contexts/FavouriteContext';

export function MovieCard({movie}) {

    const { addToFavourites, removeFromFavourites, isFavourite } = useFavouriteContext();
    const [isFav, setIsFav] = useState(isFavourite(movie.id));

    function handleFavourite() {
        if (isFav) {
            setIsFav(false);
            removeFromFavourites(movie.id);
        } else {
            setIsFav(true);
            addToFavourites(movie);
        }
    }


    return (
        <div className='movie-card'>
            <div className='image-container'>
                <img className='movie-image' src={`https://image.tmdb.org/t/p/original${movie.poster_path}`} alt={name} />
            </div>
            <div className='fav-button' onClick={handleFavourite}>{ isFav ? "❤️" : "🤍"}</div>
            <div className='movie-name'>{movie.title}</div>
            <div className='movie-year'>{movie.release_date.slice(0, 4)}</div>
        </div>
    )
}