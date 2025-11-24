import { Socket } from 'socket.io'
import { ConnectionManager } from './services/connection-manager'
import { MetricsGenerator } from './services/metrics-generator'
import {
  ClientToServerEvents,
  ServerToClientEvents,
  WEB_SOCKET_CONFIG,
} from '@repo/shared'

const metricsGenerator = new MetricsGenerator()

interface SocketListener {
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
  connectionManager: ConnectionManager
}

export const socketListener = ({
  socket,
  connectionManager,
}: SocketListener) => {
  console.log(`✅ Client connected: ${socket.id}`)

  connectionManager.addConnection(socket.id)

  socket.on('metrics:subscribe', () => {
    console.log(`📊 Client ${socket.id} subscribed to metrics`)

    const interval = setInterval(() => {
      const metrics = metricsGenerator.generateMetrics(
        connectionManager.getConnectionCount()
      )

      socket.emit('metrics:update', metrics)
    }, WEB_SOCKET_CONFIG.METRICS_INTERVAL)

    socket.data.metricsInterval = interval
  })

  socket.on('metrics:unsubscribe', () => {
    console.log(`⏸️  Client ${socket.id} unsubscribed from metrics`)

    const interval = socket.data.metricsInterval
    if (interval) {
      clearInterval(interval)
      socket.data.metricsInterval = null
    }
  })

  socket.on('disconnect', (reason) => {
    console.log(`❌ Client disconnected: ${socket.id} - Reason: ${reason}`)

    connectionManager.removeConnection(socket.id)

    const metricsInterval = socket.data.metricsInterval
    if (metricsInterval) {
      clearInterval(metricsInterval)
    }
  })

  socket.on('error', (error) => {
    console.error(`🔥 Socket error for ${socket.id}:`, error)
  })
}
