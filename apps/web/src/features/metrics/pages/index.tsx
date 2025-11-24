import { lazy, Suspense } from 'react'
import { Play, Pause } from 'lucide-react'

import { useWebSocket } from '@/shared/hooks/useWebSocket'
import { useMetrics } from '../hooks/useMetrics'
import { MetricCard } from '../components/MetricCard'
import { ConnectionStatus } from '../components/ConnectionStatus'
import { ChartSkeleton } from '../components/ChartSkeleton'

const MetricsChart = lazy(() => import('../components/MetricsChart'))

type MetricType = 'cpu' | 'memory' | 'connections' | 'requests'

interface MetricConfig {
  title: string
  getValue: (metrics: ReturnType<typeof useMetrics>) => number
  unit: string
  type: MetricType
}

const METRIC_CARDS: MetricConfig[] = [
  {
    title: 'CPU usage',
    getValue: ({ currentMetrics }) => currentMetrics?.cpu ?? 0,
    unit: '%',
    type: 'cpu',
  },
  {
    title: 'Memory usage',
    getValue: ({ currentMetrics }) => currentMetrics?.memory ?? 0,
    unit: '%',
    type: 'memory',
  },
  {
    title: 'Active connections',
    getValue: ({ connectionCount }) => connectionCount,
    unit: 'clients',
    type: 'connections',
  },
  {
    title: 'Request rate',
    getValue: ({ currentMetrics }) => currentMetrics?.requestRate ?? 0,
    unit: 'req/s',
    type: 'requests',
  },
]

export function MetricsPage() {
  const { connectionState } = useWebSocket()
  const metrics = useMetrics()
  const { cpuHistory, memoryHistory, isSubscribed, subscribe, unsubscribe } =
    metrics

  const handleToggleStream = () => {
    if (isSubscribed) {
      unsubscribe()
    } else {
      subscribe()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Real-time metrics dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              WebSocket-powered monitoring system
            </p>
          </div>

          <button
            onClick={handleToggleStream}
            title={isSubscribed ? 'Stop streaming' : 'Start streaming'}
            disabled={!connectionState.isConnected}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg font-medium
              transition-colors duration-200
              ${
                connectionState.isConnected
                  ? isSubscribed
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {isSubscribed ? (
              <>
                <Pause size={20} />
                Stop streaming
              </>
            ) : (
              <>
                <Play size={20} />
                Start streaming
              </>
            )}
          </button>
        </div>

        <ConnectionStatus connectionState={connectionState} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRIC_CARDS.map((config) => (
            <MetricCard
              key={config.type}
              title={config.title}
              value={config.getValue(metrics)}
              unit={config.unit}
              type={config.type}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Suspense fallback={<ChartSkeleton />}>
            <MetricsChart
              title="CPU usage over time"
              data={cpuHistory}
              color="#ef4444"
              unit="%"
            />
          </Suspense>

          <Suspense fallback={<ChartSkeleton />}>
            <MetricsChart
              title="Memory usage over time"
              data={memoryHistory}
              color="#3b82f6"
              unit="%"
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
