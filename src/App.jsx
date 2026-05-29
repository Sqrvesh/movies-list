import { Routes, Route } from 'react-router';
import { Home } from './pages/Home';
import { Favourites } from './pages/Favourites';
import { FavouriteProvider } from './contexts/FavouriteContext.jsx'
import './App.css'

function App() {
    return (
        <FavouriteProvider>
            <Routes>
                <Route index element={<Home />} />
                <Route path='/favourites' element={<Favourites />} />
            </Routes>
        </FavouriteProvider>

    )
}

export default App;