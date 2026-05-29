import { useState } from 'react';
import './Searchbar.css';

export function Searchbar({setMoviesList, setIsLoading}) {

    const [searchQuery, setSearchQuery] = useState("");

    async function getMoviesByName(name) {
        const url = `https://api.themoviedb.org/3/search/movie?query=${name}&include_adult=false&language=en-US&page=1`;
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

    function handleSearchBox(event) {
        setSearchQuery(event.target.value);
    }

    function handleSearch() {
        getMoviesByName(searchQuery);
    }

    return (
        <div className='search-container'>
            <input className='search-box' value={searchQuery} onChange={handleSearchBox} type="text" placeholder='Search for movies...' />
            <button className='search-button' onClick={handleSearch}>Search</button>
        </div>
    )
}