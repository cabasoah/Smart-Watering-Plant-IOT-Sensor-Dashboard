import { Wifi, WifiOff, Clock, AlertTriangle, LucideIcon } from 'lucide-react'
import { getDataFreshnessStatus } from '../lib/utils'
import { formatTimestampLocaleTimeString } from '@/shared/lib/utils'
import { type SensorStatus as SensorStatusType } from '../types'

interface SensorStatusProps {
  isConnected: boolean
  lastUpdate: number | null
}

interface StatusConfig {
  icon: LucideIcon
  color: string
  bg: string
}

interface ConnectionConfig extends StatusConfig {
  text: string
  border: string
}

const CONNECTION_STATUS_CONFIG: Record<string, ConnectionConfig> = {
  connected: {
    icon: Wifi,
    text: 'Connected',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
  },
  disconnected: {
    icon: WifiOff,
    text: 'Disconnected',
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
  },
}

const FRESHNESS_STATUS_CONFIG: Record<SensorStatusType, StatusConfig> = {
  normal: {
    icon: Clock,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  critical: {
    icon: AlertTriangle,
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
}

function getConnectionConfig(isConnected: boolean): ConnectionConfig {
  const key = isConnected ? 'connected' : 'disconnected'
  return CONNECTION_STATUS_CONFIG[key]
}

function getFreshnessConfig(status: SensorStatusType): StatusConfig {
  return FRESHNESS_STATUS_CONFIG[status]
}

export function SensorStatus({ isConnected, lastUpdate }: SensorStatusProps) {
  const freshnessStatus = lastUpdate
    ? getDataFreshnessStatus(lastUpdate)
    : 'critical'

  const connectionConfig = getConnectionConfig(isConnected)
  const freshnessConfig = getFreshnessConfig(freshnessStatus)

  const ConnectionIcon = connectionConfig.icon
  const FreshnessIcon = freshnessConfig.icon

  return (
    <div className="flex flex-wrap items-center gap-4">
      <div
        className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${connectionConfig.bg} ${connectionConfig.border}`}
      >
        <ConnectionIcon className={`h-5 w-5 ${connectionConfig.color}`} />
        <span className={`font-medium ${connectionConfig.color}`}>
          {connectionConfig.text}
        </span>
      </div>

      {lastUpdate && (
        <div
          className={`flex items-center gap-2 rounded-lg px-4 py-2 ${freshnessConfig.bg}`}
        >
          <FreshnessIcon className={`h-5 w-5 ${freshnessConfig.color}`} />
          <span className={`text-sm font-medium ${freshnessConfig.color}`}>
            Last update: {formatTimestampLocaleTimeString(lastUpdate)}
          </span>
        </div>
      )}
    </div>
  )
}
