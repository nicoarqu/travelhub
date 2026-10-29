import './App.css'
import destinations from "./data/destinations";
import CountriesPage from './pages/countries';
import { getCountries } from './services/countries';

function App() {

  return (
    <>
      <header className="site-header">
        <nav aria-label="Navegación principal">
          <ul>
            <li>
                <a href="/" className="brand">
                    <img src="https://png.pngtree.com/png-vector/20250423/ourlarge/pngtree-travel-agency-logo-design-flying-plane-destination-logotype-vector-png-image_16084205.png"
                    alt="" className="logo" width="30" height="30"/>
                     <span>TravelHub</span>
                </a>
            </li>
            <li><a href="/">Explorar</a></li>
          </ul>
        </nav>
        <div className="hero" >
          <h1>Tu próximo viaje empieza aquí.</h1>
          <p>Descubre destinos y empieza a organizar tu próxima aventura.</p>
        </div>
      </header>
      <main>
        <div className="container">
          <h2>Destinos para inspirarte</h2>
          <p>Explora algunos de los destinos más populares y encuentra inspiración para tu próximo viaje.</p>
        </div>
        <div className="destinations">
          {destinations.map((destination) => (
          <article className="destination-card" key={destination.id}>
            <img src={destination.image} alt={destination.name} className="image" />
            <h3>{destination.name}</h3>
            <p>{destination.country}</p>
            <p>{destination.description}</p>
          </article>
           ))}
        </div>
        <CountriesPage></CountriesPage>
      </main>
    </>
  )
}

export default App
