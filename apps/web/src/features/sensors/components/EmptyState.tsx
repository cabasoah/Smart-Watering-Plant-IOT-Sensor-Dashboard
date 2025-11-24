import { Activity, Loader2 } from 'lucide-react'

interface EmptyStateProps {
  isConnected: boolean
}

export function EmptyState({ isConnected }: EmptyStateProps) {
  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
        <Activity className="mb-4 h-12 w-12 text-gray-400" />
        <h3 className="mb-2 text-lg font-semibold text-gray-900">
          No Connection
        </h3>
        <p className="text-center text-sm text-gray-600">
          Waiting for connection to sensor network...
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12">
      <Loader2 className="mb-4 h-12 w-12 animate-spin text-blue-500" />
      <h3 className="mb-2 text-lg font-semibold text-gray-900">
        Receiving Data
      </h3>
      <p className="text-center text-sm text-gray-600">
        Waiting for sensor readings...
      </p>
    </div>
  )
}
