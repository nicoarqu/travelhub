import './App.css'
import { Routes, Route, Link } from 'react-router-dom';
import CountriesPage from './pages/countries';
import CountryPage from './pages/country';
import HomePage from './pages/homePage';
import NotFound from './pages/notFound';

function App() {

  return (
    <>
      <header className="site-header">
        <nav aria-label="Navegación principal">
          <ul>
            <li>
                <Link to="/" className="brand">
                    <img src="https://png.pngtree.com/png-vector/20250423/ourlarge/pngtree-travel-agency-logo-design-flying-plane-destination-logotype-vector-png-image_16084205.png"
                    alt="" className="logo" width="30" height="30"/>
                     <span>TravelHub</span>
                </Link>
            </li>
            <li><Link to="/countries">Descubre países</Link></li>
          </ul>
        </nav>
      </header>
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/countries" element={<CountriesPage />} />
        <Route path="/countries/:id" element={<CountryPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
