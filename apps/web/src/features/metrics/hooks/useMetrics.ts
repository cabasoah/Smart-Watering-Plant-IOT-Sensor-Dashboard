import { useState, useEffect, useCallback, useRef } from 'react'
import type { MetricData, ChartDataPoint } from '@repo/shared'
import { useWebSocket } from '@/shared/hooks/useWebSocket'
import { formatTimestampLocaleTimeString } from '@/shared/lib/utils'

const MAX_DATA_POINTS = 30 // Keep 30 seconds of data

interface UseMetricsReturn {
  currentMetrics: MetricData | null
  cpuHistory: ChartDataPoint[]
  memoryHistory: ChartDataPoint[]
  isSubscribed: boolean
  subscribe: () => void
  unsubscribe: () => void
  connectionCount: number
}

export function useMetrics(): UseMetricsReturn {
  const socket = useWebSocket()

  const [currentMetrics, setCurrentMetrics] = useState<MetricData | null>(null)
  const [cpuHistory, setCpuHistory] = useState<ChartDataPoint[]>([])
  const [memoryHistory, setMemoryHistory] = useState<ChartDataPoint[]>([])
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [connectionCount, setConnectionCount] = useState(0)

  const isSubscribedRef = useRef(false)

  /**
   * Handle incoming metrics data
   * Updates current metrics and history buffers
   */
  useEffect(() => {
    const handleMetricsUpdate = (data: MetricData) => {
      const time = formatTimestampLocaleTimeString(data.timestamp)

      setCurrentMetrics(data)

      setCpuHistory((prev) => {
        const newHistory = [...prev, { time, value: data.cpu }]
        return newHistory.slice(-MAX_DATA_POINTS)
      })

      setMemoryHistory((prev) => {
        const newHistory = [...prev, { time, value: data.memory }]
        return newHistory.slice(-MAX_DATA_POINTS)
      })
    }

    const handleConnectionCount = (count: number) => {
      setConnectionCount(count)
    }

    if (socket.connectionState.isConnected) {
      socket.on('metrics:update', handleMetricsUpdate)
      socket.on('connection:count', handleConnectionCount)
    }

    return () => {
      socket.off('metrics:update', handleMetricsUpdate)
      socket.off('connection:count', handleConnectionCount)
    }
  }, [socket.connectionState.isConnected, socket.on, socket.off])

  const subscribe = useCallback(() => {
    if (!isSubscribedRef.current && socket.connectionState.isConnected) {
      console.log('📊 Subscribing to metrics...')
      socket.emit('metrics:subscribe')
      setIsSubscribed(true)
      isSubscribedRef.current = true
    }
  }, [socket.connectionState.isConnected, socket.emit])

  const unsubscribe = useCallback(() => {
    if (isSubscribedRef.current && socket.connectionState.isConnected) {
      console.log('⏸️  Unsubscribing from metrics...')
      socket.emit('metrics:unsubscribe')
      setIsSubscribed(false)
      isSubscribedRef.current = false
    }
  }, [socket.connectionState.isConnected, socket.emit])

  useEffect(() => {
    return () => {
      if (isSubscribedRef.current) {
        socket.emit('metrics:unsubscribe')
      }
    }
  }, [socket.emit])

  return {
    currentMetrics,
    cpuHistory,
    memoryHistory,
    isSubscribed,
    subscribe,
    unsubscribe,
    connectionCount,
  }
}
