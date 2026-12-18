import type { Dispatch, SetStateAction } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import type { Country } from "../types/country";
import { Link } from "react-router-dom";

interface CountryCardProps {
  country: Country;
  favorites: string[];
  setFavorites: Dispatch<SetStateAction<string[]>>;
}

export default function CountryCard({ country, favorites, setFavorites }: CountryCardProps) {
  const isFavorite = favorites.includes(country.id);

  const handleFavorite = () => {

    setFavorites((previousFavorites) => {
      if(previousFavorites.includes(country.id)) {
          return previousFavorites.filter((id) => id !== country.id);
      } else {
          return [...previousFavorites, country.id];
      }
    });
  }

  return (
    <article className="country-card">
      <img
        src={country.flag || "/default-flag.png"}
        alt={`Bandera de ${country.name}`}
        className="country-detail-flag"
      />
      <h3>{country.name}</h3>
      <p>
        Capital: {country.capital ?? "No disponible"}
      </p>
      <p>{country.region}</p>
      <Link to={`/countries/${country.id}`} className="details-link">
        Ver detalles
      </Link>
      <button
        className={`favorite-btn ${isFavorite ? "active" : ""}`}
        onClick={handleFavorite}
        aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        aria-pressed={isFavorite}
        type="button"
      >
        {isFavorite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </article>
  );
}