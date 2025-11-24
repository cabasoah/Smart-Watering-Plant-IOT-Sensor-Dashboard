export * from './metrics-types'
export * from './sensor-types'

import {
  ClientToServerMetricsEvents,
  ServerToClientMetricsEvents,
} from './metrics-types'
import {
  ClientToServerSensorEvents,
  ServerToClientSensorEvents,
} from './sensor-types'

export interface ServerToClientEvents
  extends ServerToClientMetricsEvents,
    ServerToClientSensorEvents {
  'connection:count': (count: number) => void
}

export interface ClientToServerEvents
  extends ClientToServerMetricsEvents,
    ClientToServerSensorEvents {
  ping: (callback?: () => void) => void
}
