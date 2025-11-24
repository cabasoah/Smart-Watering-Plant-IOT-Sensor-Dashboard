import { z } from 'zod'

export const sensorDataSchema = z.object({
  timestamp: z.number(),
  temperature: z.number(),
  humidity: z.number(),
  pressure: z.number(),
  light: z.number(),
})
