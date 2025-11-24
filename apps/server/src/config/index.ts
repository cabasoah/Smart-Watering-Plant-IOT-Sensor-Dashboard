export const SERVER_CONFIG = {
  port: process.env.PORT || 3001,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
} as const

export const MQTT_CONFIG = {
  brokerUrl: process.env.MQTT_BROKER_URL || 'mqtt://broker.hivemq.com',
  topic: process.env.MQTT_TOPIC || 'ma/boston/sensors/tower',
  publishInterval: 2000,
} as const
