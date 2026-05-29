import { Navbar } from "../components/Navbar";
import { useFavouriteContext } from "../contexts/FavouriteContext";
import { MovieGrid } from "../components/MovieGrid";
import { Searchbar } from "../components/Searchbar";
import './Favourites.css';

export function Favourites() {

    const { favourites } = useFavouriteContext();

    return (
        <>
            <Navbar />
            {favourites.length == 0 &&
                <div className="no-fav-container">
                    <div className="no-fav-bg">
                        <div className="no-fav-text">No Favourite Movies Yet</div>
                        <div className="no-fav-desc">Start adding movies to favourites for them to show up here!</div>
                    </div>
                </div>
            }
            {favourites.length != 0 &&
                <>
                    <div className="fav-text">Your Favourites</div>
                    <MovieGrid moviesList={favourites}  />
                </> 
            }
        </>
    )
}