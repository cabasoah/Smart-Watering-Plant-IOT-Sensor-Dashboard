import { SensorStatus } from '../types'

export function getTemperatureStatus(temperature: number): SensorStatus {
  if (temperature < 15 || temperature > 30) return 'critical'
  if (temperature < 18 || temperature > 27) return 'warning'
  return 'normal'
}

export function getHumidityStatus(humidity: number): SensorStatus {
  if (humidity < 30 || humidity > 70) return 'critical'
  if (humidity < 40 || humidity > 60) return 'warning'
  return 'normal'
}

export function getPressureStatus(pressure: number): SensorStatus {
  if (pressure < 980 || pressure > 1040) return 'critical'
  if (pressure < 1000 || pressure > 1030) return 'warning'
  return 'normal'
}

export function getLightStatus(light: number): SensorStatus {
  if (light < 100 || light > 800) return 'warning'
  return 'normal'
}

export function getDataFreshnessStatus(timestamp: number): SensorStatus {
  const ageInSeconds = Math.floor((Date.now() - timestamp) / 1000)

  if (ageInSeconds > 10) return 'critical'
  if (ageInSeconds > 5) return 'warning'
  return 'normal'
}
