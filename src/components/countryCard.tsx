import type { Country } from "../types/country";
import { Link } from "react-router-dom";

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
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
    </article>
  );
}