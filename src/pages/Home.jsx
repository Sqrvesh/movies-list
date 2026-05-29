import { useEffect, useState } from "react";
import { MovieCard } from "../components/Moviecard";
import { MovieGrid } from "../components/MovieGrid";
import { Navbar } from "../components/Navbar";
import { Searchbar } from "../components/Searchbar";
import './Home.css';

export function Home() {

    const [moviesList, setMoviesList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function getMovies() {
            const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: import.meta.env.VITE_TMDB_API_KEY
                }
            };

            setIsLoading(true);
            const responseObj = await fetch(url, options);
            const data = await responseObj.json();
            setMoviesList(data.results);
            console.log(data.results);
            setIsLoading(false);
        }

        getMovies();

    }, [])



    return (
        <div className="home">
            <Navbar />
            <Searchbar setMoviesList={setMoviesList} setIsLoading={setIsLoading}/>
            {isLoading &&
                <div className="loading-text">
                    Loading...
                </div>
            }
            {!isLoading && <MovieGrid moviesList={moviesList} />}
        </div>
    )
}