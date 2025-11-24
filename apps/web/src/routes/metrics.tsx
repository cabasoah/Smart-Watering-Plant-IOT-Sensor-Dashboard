import { createFileRoute } from '@tanstack/react-router'
import { MetricsPage } from '../features/metrics/pages'

export const Route = createFileRoute('/metrics')({
  component: MetricsPage,
})
