import type { Server } from 'socket.io'
import type { ServerToClientEvents, ClientToServerEvents } from '@repo/shared'

export class ConnectionManager {
  private connections = new Set<string>()

  constructor(private io: Server<ClientToServerEvents, ServerToClientEvents>) {}

  addConnection(socketId: string): void {
    this.connections.add(socketId)
    this.broadcastConnectionCount()
  }

  removeConnection(socketId: string): void {
    this.connections.delete(socketId)
    this.broadcastConnectionCount()
  }

  getConnectionCount(): number {
    return this.connections.size
  }

  private broadcastConnectionCount(): void {
    this.io.emit('connection:count', this.connections.size)
  }
}
