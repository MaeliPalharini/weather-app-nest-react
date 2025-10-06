interface WeatherData {
    cidade: string;
    temperatura: string;
    vento: string;
    horario: string;
    erro?: string;
}

export function WeatherCard({ data }: { data: WeatherData }) {
    if (data.erro) {
        return (
            <div className="bg-red-100 text-red-700 p-4 rounded-xl text-center shadow-lg w-80">
                {data.erro}
            </div>
        );
    }

    return (
        <div className="backdrop-blur-md bg-white/20 rounded-2xl shadow-2xl p-6 w-120 text-center border border-white/30">
            <h2 className="text-2xl font-bold mb-1">{data.cidade}</h2>
            <p className="text-sm opacity-80 mb-4">{data.horario}</p>
            <div className="space-y-2 text-lg">
                <p>🌡️ {data.temperatura}</p>
                <p>💨 {data.vento}</p>
            </div>
        </div>
    );
}
