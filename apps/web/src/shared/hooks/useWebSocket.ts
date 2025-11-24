import { useEffect, useState, useCallback, useRef } from 'react'
import { io, type Socket } from 'socket.io-client'
import type {
  ServerToClientEvents,
  ClientToServerEvents,
  ConnectionState,
} from '@repo/shared'
import { WEB_SOCKET_CONFIG } from '@repo/shared'

const SERVER_URL = 'http://localhost:3001'

type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>

export function useWebSocket() {
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    isConnected: false,
    reconnectAttempts: 0,
  })

  const socketRef = useRef<TypedSocket | null>(null)

  useEffect(() => {
    const socket: TypedSocket = io(SERVER_URL, {
      reconnection: true,
      reconnectionDelay: WEB_SOCKET_CONFIG.RECONNECTION_DELAY,
      reconnectionAttempts: WEB_SOCKET_CONFIG.MAX_RECONNECTION_ATTEMPTS,
      timeout: 10000,
    })

    socketRef.current = socket

    socket.on('connect', () => {
      console.log('✅ WebSocket connected:', socket.id)

      setConnectionState((prev) => ({
        ...prev,
        isConnected: true,
        reconnectAttempts: 0,
      }))
    })

    socket.on('disconnect', (reason) => {
      console.log('❌ WebSocket disconnected:', reason)
      setConnectionState((prev) => ({
        ...prev,
        isConnected: false,
      }))
    })

    socket.io.on('reconnect_attempt', (attempt) => {
      setConnectionState((prev) => ({
        ...prev,
        reconnectAttempts: attempt,
      }))
    })

    socket.io.on('reconnect_failed', () => {
      console.error('🔥 Reconnection failed')
    })

    socket.on('connect_error', (error) => {
      console.error('🔥 Connection error:', error.message)
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  /**
   * Subscribe to events
   */
  const on = useCallback(
    <Event extends keyof ServerToClientEvents>(
      event: Event,
      callback: ServerToClientEvents[Event]
    ) => {
      // @ts-expect-error - Socket.IO's event system typing conflicts with generic constraints
      socketRef.current?.on(event, callback)
    },
    []
  )

  /**
   * Unsubscribe from events
   */
  const off = useCallback(
    <Event extends keyof ServerToClientEvents>(
      event: Event,
      callback?: ServerToClientEvents[Event]
    ) => {
      // @ts-expect-error - Socket.IO's event system typing conflicts with generic constraints
      socketRef.current?.off(event, callback)
    },
    []
  )

  /**
   * Emit events to server
   */
  const emit = useCallback(
    <Event extends keyof ClientToServerEvents>(
      event: Event,
      ...args: Parameters<ClientToServerEvents[Event]>
    ) => {
      socketRef.current?.emit(event, ...args)
    },
    []
  )

  return {
    socket: socketRef.current,
    connectionState,
    on,
    off,
    emit,
  }
}
