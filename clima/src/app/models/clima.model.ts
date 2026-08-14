export interface Pais {
  nombre: string;
  capital: string;
  latitud: number;
  longitud: number;
}

export interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  current_units: {
    time: string;
    temperature_2m: string;
    relative_humidity_2m: string;
    apparent_temperature: string;
    weather_code: string;
    wind_speed_10m: string;
  };
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
  };
}

export interface ClimaUI {
  pais: string;
  capital: string;
  condicion: string;
  temperatura: string;
  sensacionTermica: string;
  humedad: string;
  velocidadViento: string;
  fechaHora: string;
}

export const PAISES: Pais[] = [
  { nombre: 'Guatemala', capital: 'Ciudad de Guatemala', latitud: 14.6349, longitud: -90.5069 },
  { nombre: 'Costa Rica', capital: 'San José', latitud: 9.9333, longitud: -84.0833 },
  { nombre: 'México', capital: 'Ciudad de México', latitud: 19.4326, longitud: -99.1332 },
  { nombre: 'El Salvador', capital: 'San Salvador', latitud: 13.6894, longitud: -89.1872 },
  { nombre: 'Honduras', capital: 'Tegucigalpa', latitud: 14.0818, longitud: -87.2068 },
  { nombre: 'España', capital: 'Madrid', latitud: 40.4168, longitud: -3.7038 },
];

export function obtenerDescripcionClima(code: number): string {
  switch (code) {
    case 0: return 'Despejado';
    case 1: case 2: case 3: return 'Parcialmente nublado';
    case 45: case 48: return 'Niebla';
    case 51: case 53: case 55: return 'Llovizna';
    case 61: case 63: case 65: return 'Lluvia';
    case 71: case 73: case 75: return 'Nieve';
    case 80: case 81: case 82: return 'Chubascos';
    case 95: case 96: case 99: return 'Tormenta eléctrica';
    default: return 'Condición desconocida';
  }
}