import { Wifi, WifiOff } from 'lucide-react'
import type { ConnectionState } from '@repo/shared'

interface ConnectionStatusProps {
  connectionState: ConnectionState
}

export function ConnectionStatus({ connectionState }: ConnectionStatusProps) {
  const { isConnected, reconnectAttempts } = connectionState

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isConnected ? (
            <Wifi className="text-green-500" size={24} />
          ) : (
            <WifiOff className="text-red-500" size={24} />
          )}

          <div>
            <p className="text-sm font-medium text-gray-700">
              {isConnected ? 'Connected' : 'Disconnected'}
            </p>
            {reconnectAttempts > 0 && (
              <p className="text-xs text-gray-500">
                Reconnection attempt {reconnectAttempts}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
