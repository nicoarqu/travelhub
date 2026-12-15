import type { Country } from "../types/country";

const apiKey: string = import.meta.env.VITE_COUNTRIES_API_KEY;
const apiUrl: string = import.meta.env.VITE_COUNTRIES_API_URL;

export async function getCountry(id: string): Promise<Country> {
    const response = await fetch(
        `${apiUrl}/countries/v5/uuid/${id}`,
        {
            headers: {
                Authorization: `Bearer ${apiKey}`,
            },
        }
    );
    if (!response.ok) {
        const errorBody = await response.text();

        console.error("Status:", response.status);
        console.error("Error de la API:", errorBody);

        throw new Error(
            `Error fetching country: ${response.status}`
        );
    }
    const data = await response.json();
    const country = data.data.objects?.[0];

    if (!country) {
    throw new Error("No se encontró el país solicitado.");
    }
    const mappedCountry: Country = {
        id: country.uuid,
        name: country.names.common,
        capital: country.capitals?.[0]?.name,
        region: country.region,
        subregion: country.subregion,
        population: country.population,
        flag: country.flag?.url_svg || undefined,
    };
    console.log("País en log", mappedCountry);

    return mappedCountry;
    //
}