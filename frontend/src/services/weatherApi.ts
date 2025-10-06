import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3000",
});

export async function getWeather(city: string) {
    try {
        const response = await api.get(`/weather?city=${encodeURIComponent(city)}`);
        return response.data;
    } catch (error: any) {
        return { erro: error.response?.data?.erro || "Erro ao buscar o clima" };
    }
}
