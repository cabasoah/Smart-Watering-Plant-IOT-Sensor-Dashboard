import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { ChartDataPoint } from '@repo/shared'

interface MetricsChartProps {
  title: string
  data: ChartDataPoint[]
  dataKey?: string
  color?: string
  unit?: string
}

export default function MetricsChart({
  title,
  data,
  dataKey = 'value',
  color = '#3b82f6',
  unit = '%',
}: MetricsChartProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            stroke="#6b7280"
            interval="preserveStartEnd"
          />

          <YAxis
            tick={{ fontSize: 12 }}
            stroke="#6b7280"
            domain={[0, 100]}
            unit={unit}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '0.5rem',
            }}
            formatter={(value: number) => [
              `${value.toFixed(1)}${unit}`,
              'Value',
            ]}
          />

          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
