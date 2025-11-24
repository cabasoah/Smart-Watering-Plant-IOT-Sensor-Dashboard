export interface MetricData {
  timestamp: number
  cpu: number
  memory: number
  activeConnections: number
  requestRate: number
}

export interface ServerToClientMetricsEvents {
  'metrics:update': (data: MetricData) => void
}

export interface ClientToServerMetricsEvents {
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
