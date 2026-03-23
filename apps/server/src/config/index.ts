export const SERVER_CONFIG = {
  port: process.env.PORT || 3001,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
} as const

export const MQTT_CONFIG = {
  brokerUrl: process.env.MQTT_BROKER_URL || 'mqtt://broker.hivemq.com',
  topic: process.env.MQTT_TOPIC || 'ma/boston/sensors/tower',
  publishInterval: 2000,
} as const

export const WEB_SOCKET_CONFIG = {
  RECONNECTION_DELAY: 1000,
  MAX_RECONNECTION_ATTEMPTS: 5,
  METRICS_INTERVAL: 1_000,
  PING_INTERVAL: 5_000,
  PING_TIMEOUT: 10_000,
  NOTIFICATION_INTERVAL: 5_000,
} as const
