import { NavLink } from 'react-router';
import './Navbar.css';

export function Navbar() {

    return(
        <div className="navbar">
            <div className="title">Movies</div>
            <a href={"/"} className="nav-button">Home</a>
            <NavLink to={"/favourites"} className="nav-button">Favourites</NavLink>
        </div>
    );
}