import { Thermometer, Droplets, Gauge, Lightbulb } from 'lucide-react'
import { SensorData } from '@repo/shared'
import { SensorCard } from './SensorCard'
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
      icon: Lightbulb,
      label: 'Light Intensity',
      value: data.light,
      unit: 'lux',
      status: getLightStatus(data.light),
      iconColor: 'bg-yellow-500',
    },
  ]
}

export function SensorGrid({ data }: SensorGridProps) {
  const sensors = formatSensorDataToDisplay(data)

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {sensors.map((sensor) => (
        <SensorCard key={sensor.label} {...sensor} />
      ))}
    </div>
  )
}
