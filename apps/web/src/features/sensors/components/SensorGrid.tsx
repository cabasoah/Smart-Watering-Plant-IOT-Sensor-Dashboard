import { Thermometer, Droplets, Gauge, Sun, Mountain, Power } from 'lucide-react'
import { SensorData } from '@repo/shared'
import { SensorCard } from './SensorCard'
import { SensorStatus } from '../types'
import {
  getTemperatureStatus,
  getHumidityStatus,
  getPressureStatus,
  getLightStatus,
} from '../lib/utils'

interface SensorGridProps {
  data: SensorData
}

const formatSensorDataToDisplay = (data: SensorData) => {
  if (!data) return []

  return [
    {
      icon: Thermometer,
      label: 'Temperature',
      value: data.temperature,
      unit: '°C',
      status: getTemperatureStatus(data.temperature),
      iconColor: 'bg-red-500',
    },
    {
      icon: Droplets,
      label: 'Humidity',
      value: data.humidity,
      unit: '%',
      status: getHumidityStatus(data.humidity),
      iconColor: 'bg-blue-500',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: data.pressure,
      unit: 'hPa',
      status: getPressureStatus(data.pressure),
      iconColor: 'bg-purple-500',
    },
    {
      icon: Sun,
      label: 'Light Intensity',
      value: data.light,
      unit: 'lux',
      status: getLightStatus(data.light),
      iconColor: 'bg-yellow-500',
    },
    {
      icon: Mountain,
      label: 'Altitude',
      value: data.altitude,
      unit: 'm',
      status: 'normal' as SensorStatus, // Altitude remains static, so it defaults to normal status
      iconColor: 'bg-emerald-500',
    },
    {
      icon: Power,
      label: 'Pump Status',
      // Convert the boolean pumpActive value to readable text for the card
      value: data.pumpActive ? 'ON' : 'OFF', 
      unit: '', 
      // Highlight the pump in green when it is watering
      status: (data.pumpActive ? 'normal' : 'warning') as SensorStatus, 
      iconColor: data.pumpActive ? 'bg-green-500' : 'bg-gray-400',
    },
  ]
}

export function SensorGrid({ data }: SensorGridProps) {
  const sensors = formatSensorDataToDisplay(data)

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {sensors.map((sensor) => (
        <SensorCard key={sensor.label} {...sensor} />
      ))}
    </div>
  )
}
