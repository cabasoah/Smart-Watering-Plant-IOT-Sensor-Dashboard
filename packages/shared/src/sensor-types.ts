export interface SensorData {
  timestamp: number
  temperature: number
  humidity: number
  pressure: number
  light: number //lux
  altitude: number      
  pumpActive: boolean // Automated Water pump
}

export interface ServerToClientSensorEvents {
  'sensors:update': (data: SensorData) => void
}

export interface ClientToServerSensorEvents {
  'sensors:subscribe': (callback?: () => void) => void
  'sensors:unsubscribe': (callback?: () => void) => void
}
