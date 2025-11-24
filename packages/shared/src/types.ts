export interface MetricData {
  timestamp: number
  cpu: number
  memory: number
  activeConnections: number
  requestRate: number
}

export interface ServerToClientEvents {
  'metrics:update': (data: MetricData) => void
  'connection:count': (count: number) => void
}

export interface ClientToServerEvents {
  'metrics:subscribe': () => void
  'metrics:unsubscribe': () => void
}

export interface ConnectionState {
  isConnected: boolean
  reconnectAttempts: number
}

export interface ChartDataPoint {
  time: string
  value: number
}
