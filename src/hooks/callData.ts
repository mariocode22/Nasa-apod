import type { Astros } from '../types/types';

const NASA_KEY = "JLD2HuiwrAMeVkJ6Fcx4qJWZ3w4vcvPqvnWOHMRS";

// Corregida la URL - faltaba el símbolo '&' entre api_key y count
const API_URL = `https://api.nasa.gov/planetary/apod?api_key=${NASA_KEY}&count=18`;

export const fetchNasaApods = async (): Promise<Astros[]> => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Error en la petición: ${response.status} ${response.statusText}`);
        }

        const data: Astros[] = await response.json();
        return data;

    } catch (error) {
        console.error("Fallo al obtener datos de la NASA:", error);
        throw error;
    }
};