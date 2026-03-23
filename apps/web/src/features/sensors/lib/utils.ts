import { SensorStatus } from '../types'

export function getTemperatureStatus(temperature: number): SensorStatus {
  if (temperature < 15 || temperature > 32) return 'critical'
  if (temperature < 18 || temperature > 28) return 'warning'
  return 'normal'
}

export function getHumidityStatus(humidity: number): SensorStatus {
  if (humidity < 25 || humidity > 85) return 'critical'
  if (humidity < 40 || humidity > 75) return 'warning'
  return 'normal'
}

export function getPressureStatus(pressure: number): SensorStatus {
  if (pressure < 980 || pressure > 1040) return 'critical'
  if (pressure < 1000 || pressure > 1030) return 'warning'
  return 'normal'
}

export function getLightStatus(light: number): SensorStatus {
  if (light < 100 || light > 10000) return 'critical'
  if (light < 250 || light > 5000) return 'warning'
  return 'normal'
}

export function getDataFreshnessStatus(timestamp: number): SensorStatus {
  const ageInSeconds = Math.floor((Date.now() - timestamp) / 1000)

  if (ageInSeconds > 10) return 'critical'
  if (ageInSeconds > 5) return 'warning'
  return 'normal'
}

export type PlantHealthState = 'under-watered' | 'optimal' | 'over-watered' | 'analyzing';

export const getPlantHealthStatus = (humidity: number | undefined): PlantHealthState => {
  if (humidity === undefined) return 'analyzing';
  
  // You can adjust these thresholds based on your specific plant
  if (humidity < 30) return 'under-watered';
  if (humidity >= 30 && humidity <= 65) return 'optimal';
  return 'over-watered'; // Humidity > 65
}
