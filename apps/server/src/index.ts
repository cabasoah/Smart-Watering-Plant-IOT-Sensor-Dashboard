import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

import type { ServerToClientEvents, ClientToServerEvents } from '@repo/shared'
import { WEB_SOCKET_CONFIG } from '@repo/shared'
import { ConnectionManager } from './services/connection-manager'
import { socketListener } from './socket'

const app = express()
app.use(cors())

const httpServer = createServer(app)

const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
  pingInterval: WEB_SOCKET_CONFIG.PING_INTERVAL,
  pingTimeout: WEB_SOCKET_CONFIG.PING_TIMEOUT,
})

const connectionManager = new ConnectionManager(io)

app.get('/health', (_req, res) => {
  res.json({
    status: 'healthy',
    connections: connectionManager.getConnectionCount(),
    uptime: process.uptime(),
  })
})

io.on('connection', (socket) => socketListener({ socket, connectionManager }))

const PORT = process.env.PORT || 3001

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
