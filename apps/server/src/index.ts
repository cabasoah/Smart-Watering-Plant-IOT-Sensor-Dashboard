import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

import type { ServerToClientEvents, ClientToServerEvents } from '@repo/shared'
import { WEB_SOCKET_CONFIG } from '@repo/shared'
import { ConnectionManager } from './services/connection-manager'
import { MqttService } from './services/mqtt-service'
import { socketListener, isSocketSubscribedToSensors } from './socket'
import { SERVER_CONFIG, MQTT_CONFIG } from './config'

const app = express()
app.use(cors())

const httpServer = createServer(app)

const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
  cors: {
    origin: SERVER_CONFIG.corsOrigin,
    methods: ['GET', 'POST'],
  },
  pingInterval: WEB_SOCKET_CONFIG.PING_INTERVAL,
  pingTimeout: WEB_SOCKET_CONFIG.PING_TIMEOUT,
})

const connectionManager = new ConnectionManager(io)

const mqttService = new MqttService({
  brokerUrl: MQTT_CONFIG.brokerUrl,
  topic: MQTT_CONFIG.topic,
  publishInterval: MQTT_CONFIG.publishInterval,
})

mqttService.onMessage((sensorData) => {
  io.sockets.sockets.forEach((socket) => {
    if (isSocketSubscribedToSensors(socket)) {
      socket.emit('sensors:update', sensorData)
    }
  })
})

app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    connections: connectionManager.getConnectionCount(),
    uptime: process.uptime(),
    mqtt: {
      connected: mqttService.isConnected(),
      topic: mqttService.getTopic(),
    },
  })
})

io.on('connection', (socket) => socketListener({ socket, connectionManager }))

httpServer.listen(SERVER_CONFIG.port, () => {
  console.log(`🚀 Server running on http://localhost:${SERVER_CONFIG.port}`)
})

process.on('SIGINT', () => {
  console.log('🛑 Shutting down...')
  mqttService.disconnect()
  httpServer.close()
  process.exit(0)
})

process.on('SIGTERM', () => {
  console.log('🛑 Shutting down...')
  mqttService.disconnect()
  httpServer.close()
  process.exit(0)
})
