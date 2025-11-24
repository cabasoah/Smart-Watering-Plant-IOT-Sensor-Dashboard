import { createFileRoute } from '@tanstack/react-router'
import { SensorsPage } from '@/features/sensors/pages'

export const Route = createFileRoute('/sensors')({
  component: SensorsPage,
})
