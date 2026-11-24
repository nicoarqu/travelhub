import type { Country } from "../types/country";

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <article className="country-card">
      {country.flag && (
          <img src={country.flag} alt={`Bandera de ${country.name}`} className="image" />
      )}
      {!country.flag && (
          <img src="/default-flag.png" alt={`Bandera de ${country.name}`} className="image" />
      )}
      <h3>{country.name}</h3>
      <p>
        Capital: {country.capital ?? "No disponible"}
      </p>
      <p>{country.region}</p>
    </article>
  );
}