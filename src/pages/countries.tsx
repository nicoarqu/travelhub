import { useEffect, useState } from "react";
import { getCountries } from "../services/countries";
import type { Country } from "../types/country";
import CountryCard from "../components/countryCard";

export default function CountriesPage() {
  // Estados de React
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [favorites, setFavorites] = useState<string[]>([]);
  // useEffect para llamar a getCountries()
  useEffect(() => {
    async function loadCountries() {
      try {
        const data = await getCountries();
        setCountries(data);
        // console.log("Países obtenidos:", data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
        // console.error("Error al obtener países:", err); 
      } finally {
        setLoading(false);
      }
    }
    loadCountries();
  }, []);


  const filteredCountries = countries.filter((country) => {
    const matchesName = country.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRegion =
      selectedRegion === "All" ||
      country.region === selectedRegion;

    return matchesName && matchesRegion;
    });
  console.log("Países filtrados:", filteredCountries.length);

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
      <div className="busqueda">
        <input
        type="text"
        placeholder="Buscar país..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
      <select
        value={selectedRegion}
        onChange={(e) => setSelectedRegion(e.target.value)}
      >
        <option value="All">Todas las regiones</option>
        <option value="Africa">África</option>
        <option value="Americas">Américas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europa</option>
        <option value="Oceania">Oceanía</option>
      </select>
      </div>
      {filteredCountries.length === 0 ? (
          <p>No se encontraron países con esos criterios.</p>
      ) : (
      // Grid de tarjetas
      <div className="countries-grid">
        {filteredCountries.map((country) => (
          <CountryCard key={country.id} country={country} favorites={favorites} setFavorites={setFavorites} />
        ))}
      </div>
      )}

    </main>
  );
}