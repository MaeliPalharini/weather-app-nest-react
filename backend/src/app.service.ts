import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class WeatherService {
    constructor(private readonly httpService: HttpService) {}

    async getWeather(city: string) {
        try {
            // 1. Busca latitude e longitude via Geocoding API
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
            const geoResponse = await firstValueFrom(this.httpService.get(geoUrl));

            if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
                throw new Error('Cidade não encontrada.');
            }

            const { latitude, longitude, name, country } = geoResponse.data.results[0];

            // 2. Busca dados climáticos com base nas coordenadas
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
            const weatherResponse = await firstValueFrom(this.httpService.get(weatherUrl));

            const { temperature, windspeed, time } = weatherResponse.data.current_weather;

            return {
                cidade: `${name}, ${country}`,
                temperatura: `${temperature} °C`,
                vento: `${windspeed} km/h`,
                horario: time,
            };
        } catch (error) {
            return {
                erro: error.message || 'Erro ao buscar dados do clima.',
            };
        }
    }
}

