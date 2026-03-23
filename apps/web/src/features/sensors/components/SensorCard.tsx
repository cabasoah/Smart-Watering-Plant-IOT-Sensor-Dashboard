import { memo } from 'react'
import { LucideIcon } from 'lucide-react'

import { SensorStatus } from '../types'

interface SensorCardProps {
  icon: LucideIcon
  label: string
  value: number | string
  unit: string
  status: SensorStatus
  iconColor: string
}

const statusStyles: Record<SensorStatus, string> = {
  normal: 'border-green-200 bg-green-50',
  warning: 'border-yellow-200 bg-yellow-50',
  critical: 'border-red-200 bg-red-50',
}

const statusIndicatorStyles: Record<SensorStatus, string> = {
  normal: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500',
}

export const SensorCard = memo(function Component({
  icon: Icon,
  label,
  value,
  unit,
  status,
  iconColor,
}: SensorCardProps) {
  return (
    <div
      className={`relative rounded-xl border-2 p-6 transition-all hover:shadow-lg ${statusStyles[status]}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`rounded-lg p-2 ${iconColor}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">{label}</p>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">
                {typeof value === 'number' ? value.toFixed(2) : value}
              </span>
              <span className="text-lg font-medium text-gray-500">{unit}</span>
            </div>
          </div>
        </div>
        <div
          className={`h-3 w-3 rounded-full ${statusIndicatorStyles[status]} animate-pulse`}
        />
      </div>
    </div>
  )
})
