import { useWebSocket } from '@/shared/hooks/useWebSocket'
import { useSensors } from '../hooks/useSensors'
import { SensorGrid } from '../components/SensorGrid'
import { SensorStatus } from '../components/SensorStatus'
import { SensorSkeleton } from '../components/SensorSkeleton'
import { EmptyState } from '../components/EmptyState'
import { PlantHealthBanner } from '../components/PlantHealthBanner'

export function SensorsPage() {
  const { data } = useSensors()
  const {
    connectionState: { isConnected },
  } = useWebSocket()

  const shouldShowSkeleton = isConnected && !data

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              IoT Sensor dashboard
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Real-time monitoring of environmental sensors
            </p>
          </div>
          <SensorStatus
            isConnected={isConnected}
            lastUpdate={data?.timestamp ?? null}
          />
        </div>

        {/* The New Hero Banner */}
        <PlantHealthBanner data={data} />

        {data ? (
          <SensorGrid data={data} />
        ) : shouldShowSkeleton ? (
          <SensorSkeleton />
        ) : (
          <EmptyState isConnected={isConnected} />
        )}
      </div>
    </div>
  )
}
