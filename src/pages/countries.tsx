import { useEffect, useState } from "react";
import { getCountries } from "../services/countries";
import type { Country } from "../types/country";

export default function CountriesPage() {
  // Estados de React
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // useEffect para llamar a getCountries()
  useEffect(() => {
    // Llamada a la función getCountries() para obtener los países
    getCountries().then((data) => {
      setCountries(data);
      setLoading(false);
      console.log("Países obtenidos:", data);
    }).catch((err) => {
      setError(err.message);
      setLoading(false);
    });
  }, []);

  return (
    <main>
      <h1>Descubre países</h1>
      {/* Carga, error o lista de países */}
      {loading ? (
        <p>Cargando países...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <ul>
          {countries.map((country) => (
            <li key={country.id}>{country.name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}