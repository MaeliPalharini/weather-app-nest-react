import { useState } from "react";
import { getWeather } from "../services/weatherApi";
import { WeatherCard } from "../components/WeatherCard";
import { motion } from "framer-motion";

export function Home() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    async function handleSearch() {
        if (!city) return;
        setLoading(true);
        const data = await getWeather(city);
        setWeather(data);
        setLoading(false);
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-400 to-blue-700 text-white p-6">
            <motion.h1
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-6xl font-bold mb-8 flex items-center gap-2"
            >
                <span>🌦️</span> Weather App
            </motion.h1>

            <div className="flex gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Digite o nome da cidade..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-gray-300 w-64 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                    onClick={handleSearch}
                    disabled={loading}
                    className="px-5 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 disabled:opacity-60"
                >
                    {loading ? "Buscando..." : "Buscar"}
                </button>
            </div>

            {weather && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <WeatherCard data={weather} />
                </motion.div>
            )}
        </div>
    );
}
