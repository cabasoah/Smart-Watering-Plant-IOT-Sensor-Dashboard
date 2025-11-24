import type { MetricData } from '@repo/shared'

export class MetricsGenerator {
  private requestCount = 0
  private lastRequestTime = Date.now()

  generateMetrics(activeConnections: number): MetricData {
    const now = Date.now()

    const cpuBase = 50 + Math.sin(now / 5000) * 20
    const cpu = Math.max(0, Math.min(100, cpuBase + this.randomVariation(10)))

    const memoryBase = 60 + Math.sin(now / 10000) * 25
    const memory = Math.max(
      0,
      Math.min(100, memoryBase + this.randomVariation(5))
    )

    const requestRate = this.calculateRequestRate()

    return {
      timestamp: now,
      cpu: Number(cpu.toFixed(2)),
      memory: Number(memory.toFixed(2)),
      activeConnections,
      requestRate,
    }
  }

  private calculateRequestRate(): number {
    const now = Date.now()

    const timeDiff = now - this.lastRequestTime
    const timeDiffInSeconds = timeDiff / 1000

    const newRequests = Math.floor(Math.random() * 50)
    this.requestCount += newRequests

    const ratePerSecond =
      timeDiffInSeconds > 0 ? newRequests / timeDiffInSeconds : 0

    this.lastRequestTime = now

    return Number(ratePerSecond.toFixed(0))
  }

  private randomVariation(maxVariation: number): number {
    return (Math.random() - 0.5) * maxVariation
  }
}
