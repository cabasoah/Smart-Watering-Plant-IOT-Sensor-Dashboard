import { Socket } from 'socket.io'
import { ConnectionManager } from './services/connection-manager'
import { MetricsGenerator } from './services/metrics-generator'
import { ClientToServerEvents, ServerToClientEvents } from '@repo/shared'
import { WEB_SOCKET_CONFIG } from './config'

const metricsGenerator = new MetricsGenerator()

interface SocketListener {
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
  connectionManager: ConnectionManager
}

interface SocketData {
  metricsInterval: NodeJS.Timeout | null
  sensorsSubscribed: boolean
}

export const socketListener = ({
  socket,
  connectionManager,
}: SocketListener) => {
  console.log(`✅ Client connected: ${socket.id}`)

  connectionManager.addConnection(socket.id)

  socket.on('metrics:subscribe', () => {
    handleMetricsSubscribe(socket, connectionManager)
  })

  socket.on('metrics:unsubscribe', () => {
    handleMetricsUnsubscribe(socket)
  })

  socket.on('sensors:subscribe', () => {
    handleSensorsSubscribe(socket)
  })

  socket.on('sensors:unsubscribe', () => {
    handleSensorsUnsubscribe(socket)
  })

  socket.on('disconnect', (reason) => {
    handleDisconnect(socket, connectionManager, reason)
  })

  socket.on('error', (error) => {
    handleError(socket, error)
  })

  socket.on('ping', (callback) => {
    if (callback) callback()
  })
}

function handleMetricsSubscribe(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>,
  connectionManager: ConnectionManager
): void {
  console.log(`📊 Client ${socket.id} subscribed to metrics`)

  const socketData = socket.data as SocketData

  if (socketData.metricsInterval) {
    return
  }

  const interval = setInterval(() => {
    const metrics = metricsGenerator.generateMetrics(
      connectionManager.getConnectionCount()
    )

    socket.emit('metrics:update', metrics)
  }, WEB_SOCKET_CONFIG.METRICS_INTERVAL)

  socketData.metricsInterval = interval
}

function handleMetricsUnsubscribe(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
): void {
  console.log(`⏸️  Client ${socket.id} unsubscribed from metrics`)

  const socketData = socket.data as SocketData

  if (socketData.metricsInterval) {
    clearInterval(socketData.metricsInterval)
    socketData.metricsInterval = null
  }
}

function handleSensorsSubscribe(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
): void {
  console.log(`🌡️  Client ${socket.id} subscribed to sensors`)

  const socketData = socket.data as SocketData
  socketData.sensorsSubscribed = true
}

function handleSensorsUnsubscribe(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
): void {
  console.log(`⏸️  Client ${socket.id} unsubscribed from sensors`)

  const socketData = socket.data as SocketData
  socketData.sensorsSubscribed = false
}

function handleDisconnect(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>,
  connectionManager: ConnectionManager,
  reason: string
): void {
  console.log(`❌ Client disconnected: ${socket.id} - Reason: ${reason}`)

  connectionManager.removeConnection(socket.id)

  const socketData = socket.data as SocketData

  if (socketData.metricsInterval) {
    clearInterval(socketData.metricsInterval)
  }
}

function handleError(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>,
  error: Error
): void {
  console.error(`🔥 Socket error for ${socket.id}:`, error)
}

export function isSocketSubscribedToSensors(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>
): boolean {
  const socketData = socket.data as SocketData
  return socketData.sensorsSubscribed === true
}
