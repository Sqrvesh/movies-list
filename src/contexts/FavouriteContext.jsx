import { createContext, useContext, useEffect, useState } from "react";

const FavouriteContext = createContext();

export function useFavouriteContext() {
    return useContext(FavouriteContext);
}

export function FavouriteProvider({children}) {
    
    const [favourites, setFavourites] = useState(JSON.parse(localStorage.getItem('favourites')) || []);

    // useEffect(() => {
    //     setFavourites(JSON.parse(localStorage.getItem('favourites')));
    // }, [])

    useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites));
    }, [favourites])

    function addToFavourites(movie) {
        setFavourites(prev => [...prev, movie]);
    }

    function removeFromFavourites(movieID) {
       setFavourites(prev => prev.filter(movie => movieID !== movie.id));
    }

    function isFavourite(movieID) {

        for (let i = 0; i < favourites.length; i++) {
            if (movieID === favourites[i].id) return true;
        }

        return false;
    }

    const values = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    }
    
    return (
        <FavouriteContext.Provider value={values}>
            {children}
        </FavouriteContext.Provider>
    )
}