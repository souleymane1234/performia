import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { EvolutionPoint } from '../../../data/mocks/drhDashboard'
import './EvolutionChart.css'

type EvolutionChartProps = {
  data: EvolutionPoint[]
}

export function EvolutionChart({ data }: EvolutionChartProps) {
  return (
    <div className="evolution-chart">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="period"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <YAxis
            domain={[5.5, 8.5]}
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}`}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              fontSize: '0.8125rem',
            }}
            formatter={(value) => {
              const n = typeof value === 'number' ? value : Number(value)
              return [`${n.toFixed(1)}/10`, '']
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '0.8125rem', paddingTop: 12 }}
            formatter={(value) =>
              value === 'score' ? 'Votre entreprise' : 'Moyenne secteur'
            }
          />
          <Line
            type="monotone"
            dataKey="score"
            name="score"
            stroke="var(--brand)"
            strokeWidth={2.5}
            dot={{ fill: 'var(--brand)', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="sectorAvg"
            name="sectorAvg"
            stroke="var(--text-muted)"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={{ fill: 'var(--text-muted)', r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
