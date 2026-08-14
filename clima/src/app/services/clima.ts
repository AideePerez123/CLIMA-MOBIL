import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Pais, OpenMeteoResponse, ClimaUI, obtenerDescripcionClima } from '../models/clima.model';

@Injectable({
  providedIn: 'root'
})
export class ClimaService {
  private http = inject(HttpClient);

  obtenerClima(pais: Pais): Observable<ClimaUI> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${pais.latitud}&longitude=${pais.longitud}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

    return this.http.get<OpenMeteoResponse>(url).pipe(
      map((res) => {
        return {
          pais: pais.nombre,
          capital: pais.capital,
          condicion: obtenerDescripcionClima(res.current.weather_code),
          temperatura: `${res.current.temperature_2m} ${res.current_units.temperature_2m}`,
          sensacionTermica: `${res.current.apparent_temperature} ${res.current_units.apparent_temperature}`,
          humedad: `${res.current.relative_humidity_2m} ${res.current_units.relative_humidity_2m}`,
          velocidadViento: `${res.current.wind_speed_10m} ${res.current_units.wind_speed_10m}`,
          fechaHora: res.current.time.replace('T', ' ')
        };
      })
    );
  }
}