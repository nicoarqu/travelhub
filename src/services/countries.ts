import type { Country } from "../types/country";

const apiKey: string = import.meta.env.VITE_COUNTRIES_API_KEY;
const apiUrl: string = import.meta.env.VITE_COUNTRIES_API_URL;

export async function getCountries(): Promise<Country[]> {
    // Tu implementación
    const response = await fetch(
        `${apiUrl}/countries/v5?limit=100&fields=uuid,names,capitals,region,subregion,population,flag`,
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
            `Error fetching countries: ${response.status}`
        );
    }
    const data = await response.json();
    // const countries = data.data.objects;
    console.log("Respuesta de la API:", data);
    const countries: any[] = data.data.objects;
    const mappedCountries: Country[] = countries.map((country: any) => ({
        id: country.uuid,
        name: country.names.common,
        capital: country.capitals[0] ? country.capitals[0].name : undefined,
        region: country.region,
        subregion: country.subregion,
        population: country.population,
        flag: country.flag.url_svg ? country.flag.url_svg : undefined,
    }));
    return mappedCountries;
    //
}