import { Activity, Cpu, HardDrive, Users } from 'lucide-react'
import { METRIC_THRESHOLDS } from '@repo/shared'
import type { ReactNode } from 'react'

type MetricType = 'cpu' | 'memory' | 'connections' | 'requests'

interface MetricCardProps {
  title: string
  value: number
  unit: string
  type: MetricType
}

const getStatusColorBasedOnMetricType = ({
  type,
  value,
}: {
  type: MetricType
  value: number
}): string => {
  if (type === 'cpu') {
    if (value >= METRIC_THRESHOLDS.CPU_CRITICAL) return 'text-red-500'
    if (value >= METRIC_THRESHOLDS.CPU_WARNING) return 'text-yellow-500'

    return 'text-green-500'
  }

  if (type === 'memory') {
    if (value >= METRIC_THRESHOLDS.MEMORY_CRITICAL) return 'text-red-500'
    if (value >= METRIC_THRESHOLDS.MEMORY_WARNING) return 'text-yellow-500'

    return 'text-green-500'
  }

  return 'text-blue-500'
}

const getIconBasedOnMetricType = ({
  type,
  statusColor,
}: {
  type: MetricType
  statusColor: string
}): ReactNode => {
  const iconProps = {
    size: 24,
    className: statusColor,
  }

  const iconsMap: Record<MetricType, ReactNode> = {
    cpu: <Cpu {...iconProps} />,
    memory: <HardDrive {...iconProps} />,
    connections: <Users {...iconProps} />,
    requests: <Activity {...iconProps} />,
  }

  return iconsMap[type]
}

export function MetricCard({ title, value, unit, type }: MetricCardProps) {
  const metricStatusColor = getStatusColorBasedOnMetricType({
    value,
    type,
  })

  const metricIcon = getIconBasedOnMetricType({
    type,
    statusColor: metricStatusColor,
  })

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        {metricIcon}
      </div>

      <div className="flex items-baseline gap-2">
        <span className={`text-3xl font-bold ${metricStatusColor}`}>
          {value.toFixed(type === 'connections' || type === 'requests' ? 0 : 1)}
        </span>
        <span className="text-sm text-gray-500">{unit}</span>
      </div>
    </div>
  )
}
