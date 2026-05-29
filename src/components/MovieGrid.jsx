import { MovieCard } from './Moviecard';
import './MovieGrid.css';

export function MovieGrid({moviesList}) {

    return (
        <div className='movie-grid'>
            {
                moviesList.map((movie, index) => {
                    return (
                        <MovieCard key={index} movie={movie} />
                    )
                })
            }
        </div>
    )
}