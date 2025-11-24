export * from './types'

export const WEB_SOCKET_CONFIG = {
  RECONNECTION_DELAY: 1000,
  MAX_RECONNECTION_ATTEMPTS: 5,
  METRICS_INTERVAL: 1_000, // 1 second
  PING_INTERVAL: 5_000, // 5 seconds
  PING_TIMEOUT: 10_000, // 10 seconds
  NOTIFICATION_INTERVAL: 5_000, // 5 seconds for new notifications
} as const

export const METRIC_THRESHOLDS = {
  CPU_WARNING: 70,
  CPU_CRITICAL: 90,
  MEMORY_WARNING: 75,
  MEMORY_CRITICAL: 90,
} as const
