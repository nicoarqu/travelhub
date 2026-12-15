import { useParams } from "react-router-dom";
import { getCountry } from "../services/country";
import { useEffect, useState } from "react";
import type { Country } from "../types/country";

export default function CountryPage() {
  const { id } = useParams();

  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchCountry = async () => {
      setLoading(true);
      setError(null);
      setCountry(null);
      if (!id) {
        setError("No se ha especificado un país.");
        setLoading(false);
        return;
      }
      try {
        const countryData = await getCountry(id);
        setCountry(countryData);
      } catch (error) {
        console.error("Error fetching country:", error);
        setError("Error al cargar los detalles del país.");
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [id]);

  if (loading) {
    return <main className="country-detail"><h1>Descubre países</h1><p>Cargando país...</p></main>;
  }

  if (error) {
    return <main className="country-detail"><h1>Descubre países</h1><p>{error}</p></main>;
  }

  if (!country) {
    return (
      <main className="country-detail">
        <h1>País no encontrado</h1>
      </main>
    );
  }

  return (
    <main className="country-detail">
      <div className="country-detail-card">
        <img
          src={country.flag || "/default-flag.png"}
          alt={`Bandera de ${country.name}`}
          className="country-detail-flag"
        />
        <h1>{country.name}</h1>

        <div className="country-info">
          <div className="country-info-item">
            <span>Capital</span>
            <strong>{country.capital ?? "No disponible"}</strong>
          </div>

          <div className="country-info-item">
            <span>Región</span>
            <strong>{country.region || "No disponible"}</strong>
          </div>

          <div className="country-info-item">
            <span>Subregión</span>
            <strong>{country.subregion ?? "No disponible"}</strong>
          </div>

          <div className="country-info-item">
            <span>Población</span>
            <strong>
              {country.population.toLocaleString("es-ES")}
            </strong>
          </div>
        </div>
      </div>
    </main>
  );
}