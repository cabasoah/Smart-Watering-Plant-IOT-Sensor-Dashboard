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
    if (socketRef.current) return

    const socket: TypedSocket = io(SERVER_URL, {
      reconnection: true,
      reconnectionDelay: WEB_SOCKET_CONFIG.RECONNECTION_DELAY,
      reconnectionAttempts: WEB_SOCKET_CONFIG.MAX_RECONNECTION_ATTEMPTS,
      timeout: 10000,
    })

    socketRef.current = socket

    const handleConnect = () => {
      console.log('✅ WebSocket connected:', socket.id)
      setConnectionState((prev) => ({
        ...prev,
        isConnected: true,
        reconnectAttempts: 0,
      }))
    }

    const handleDisconnect = (reason: string) => {
      console.log('❌ WebSocket disconnected:', reason)
      setConnectionState((prev) => ({
        ...prev,
        isConnected: false,
      }))
    }

    const handleReconnectAttempt = (attempt: number) => {
      setConnectionState((prev) => ({
        ...prev,
        reconnectAttempts: attempt,
      }))
    }

    const handleReconnectFailed = () => {
      console.error('🔥 Reconnection failed')
    }

    const handleConnectError = (error: Error) => {
      console.error('🔥 Connection error:', error.message)
    }

    socket.on('connect', handleConnect)
    socket.on('disconnect', handleDisconnect)
    socket.io.on('reconnect_attempt', handleReconnectAttempt)
    socket.io.on('reconnect_failed', handleReconnectFailed)
    socket.on('connect_error', handleConnectError)

    return () => {
      socket.off('connect', handleConnect)
      socket.off('disconnect', handleDisconnect)
      socket.io.off('reconnect_attempt', handleReconnectAttempt)
      socket.io.off('reconnect_failed', handleReconnectFailed)
      socket.off('connect_error', handleConnectError)
      socket.disconnect()
      socketRef.current = null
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
