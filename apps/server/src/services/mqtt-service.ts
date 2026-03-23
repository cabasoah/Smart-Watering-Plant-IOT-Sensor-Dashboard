import { SensorData } from '@repo/shared'
import mqtt, { MqttClient } from 'mqtt'

interface MqttConfig {
  brokerUrl: string
  topic: string
  publishInterval: number
}

type MessageHandler = (data: SensorData) => void

export class MqttService {
  private client: MqttClient
  private config: MqttConfig
  private publishIntervalId: NodeJS.Timeout | null = null
  private messageHandlers: Set<MessageHandler> = new Set()

  constructor(config: MqttConfig) {
    this.config = config
    this.client = this.createClient()
  }

  private createClient(): MqttClient {
    const client = mqtt.connect(this.config.brokerUrl, {
      clientId: `server_${Math.random().toString(16).slice(2, 10)}`,
      clean: true,
      connectTimeout: 4000,
      reconnectPeriod: 1000,
    })

    client.on('connect', () => this.handleConnect())
    client.on('message', (topic, message) => this.handleMessage(topic, message))
    client.on('error', (error) => this.handleError(error))
    client.on('offline', () => this.handleOffline())
    client.on('reconnect', () => this.handleReconnect())

    return client
  }

  private handleConnect(): void {
    console.log('✅ Connected to MQTT broker')

    this.client.subscribe(this.config.topic, { qos: 1 }, (error) => {
      if (error) {
        console.error('❌ Subscription error:', error)
        return
      }

      console.log(`📡 Subscribed to topic "${this.config.topic}"`)
      this.startPublishing()
    })
  }

  private handleMessage(topic: string, message: Buffer): void {
    try {
      const data = JSON.parse(message.toString()) as SensorData
      console.log(`📨 Received sensor data on ${topic}:`, data)

      this.messageHandlers.forEach((handler) => handler(data))
    } catch (error) {
      console.error('❌ Error parsing MQTT message:', error)
    }
  }

  private handleError(error: Error): void {
    console.error('🔥 MQTT error:', error)
  }

  private handleOffline(): void {
    console.log('📴 MQTT client offline')
  }

  private handleReconnect(): void {
    console.log('🔄 Reconnecting to MQTT broker...')
  }

  private startPublishing(): void {
    console.log('🎲 Starting IoT sensor simulation...')

    this.publishIntervalId = setInterval(() => {
      const sensorData = this.generateSensorData()
      this.publish(sensorData)
    }, this.config.publishInterval)
  }

  private generateSensorData(): SensorData {
    const now = Date.now()

    return {
      timestamp: now,
      temperature: Number((20 + Math.random() * 15).toFixed(2)),
      humidity: Number((40 + Math.random() * 40).toFixed(2)),
      pressure: Number((1000 + Math.random() * 50).toFixed(2)),
      light: Number((Math.random() * 1000).toFixed(2)),
      altitude: Number((-50 + Math.random() * 10).toFixed(2)), 
      pumpActive: Math.random() > 0.8,
    }
  }

  private publish(data: SensorData): void {
    this.client.publish(
      this.config.topic,
      JSON.stringify(data),
      { qos: 1, retain: false },
      (error) => {
        if (error) {
          console.error('❌ Publish error:', error)
          return
        }

        console.log('📤 Published sensor data:', data)
      }
    )
  }

  public onMessage(handler: MessageHandler): void {
    this.messageHandlers.add(handler)
  }

  public removeMessageHandler(handler: MessageHandler): void {
    this.messageHandlers.delete(handler)
  }

  public isConnected(): boolean {
    return this.client.connected
  }

  public getTopic(): string {
    return this.config.topic
  }

  public disconnect(): void {
    if (this.publishIntervalId) {
      clearInterval(this.publishIntervalId)
      this.publishIntervalId = null
    }

    this.client.end()
    console.log('🛑 MQTT client disconnected')
  }
}
