import { useState, useEffect, useRef } from 'react'
import type { SensorData } from '@repo/shared'
import { useWebSocket } from '@/shared/hooks/useWebSocket'
import { sensorDataSchema } from '../lib/validation'

const BUFFER_INTERVAL = 1000 // Update UI every 1 second max

interface UseSensorsReturn {
  data: SensorData | null
  isConnected: boolean
}

export function useSensors(): UseSensorsReturn {
  const { connectionState, on, off, emit } = useWebSocket()
  const [data, setData] = useState<SensorData | null>(null)
  const bufferRef = useRef<SensorData | null>(null)
  const timerRef = useRef<number | null>(null)

  const isSubscribedRef = useRef(false)

  useEffect(() => {
    if (!connectionState.isConnected) return

    if (!isSubscribedRef.current) {
      console.log('📊 Subscribing to sensors...')
      emit('sensors:subscribe')
      isSubscribedRef.current = true
    }

    const handleSensorsUpdate = (rawData: unknown) => {
      const result = sensorDataSchema.safeParse(rawData)

      if (!result.success) {
        console.error('Invalid sensor data received:', result.error)
        return
      }

      bufferRef.current = result.data

      if (!timerRef.current) {
        timerRef.current = setTimeout(() => {
          if (bufferRef.current) {
            setData(bufferRef.current)
          }

          timerRef.current = null
        }, BUFFER_INTERVAL)
      }
    }
 
    // ensure backend (socket.ts) emits 'sensors:update'
    on('sensors:update', handleSensorsUpdate)

    return () => {
      off('sensors:update', handleSensorsUpdate)

      if (isSubscribedRef.current) {
        emit('sensors:unsubscribe')
        isSubscribedRef.current = false
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [connectionState.isConnected, on, off, emit])

  return { data, isConnected: connectionState.isConnected}
}
