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
    async function loadCountries() {
      try {
        const data = await getCountries();
        setCountries(data);
        // console.log("Países obtenidos:", data);
      } catch (err: any) {
        setError(err instanceof Error ? err.message : "Error desconocido");
        // console.error("Error al obtener países:", err); 
      } finally {
        setLoading(false);
      }
    }
    loadCountries();
  }, []);

  if (loading) {
      return <main><h1>Descubre países</h1><p>Cargando países...</p></main>;
  }

  if (error) {
    return <main><h1>Descubre países</h1><p>Error: {error}</p></main>;
  }

  if (countries.length === 0) {
    return <main><h1>Descubre países</h1><p>No se encontraron países.</p></main>;
  }

  return (
    <main>
      <h1>Descubre países</h1>
        <ul>
          {countries.map((country) => (
            <li key={country.id}>{country.name}</li>
          ))}
        </ul>
    </main>
  );
}