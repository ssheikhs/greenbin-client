"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  color: "var(--popover-foreground)",
  fontSize: 13,
}

const axisTick = { fontSize: 12, fill: "var(--muted-foreground)" }

type Row = Record<string, string | number>
type Series = { key: string; label: string; color?: string }

function NoData() {
  return (
    <div className="grid h-full place-items-center rounded-xl border border-dashed text-sm text-muted-foreground">
      No data yet
    </div>
  )
}

const hasData = (data: Row[], keys: string[]) => data.some((d) => keys.some((k) => Number(d[k]) > 0))

export function DonutChart({ data, unit = "" }: { data: { name: string; value: number }[]; unit?: string }) {
  const filtered = data.filter((d) => d.value > 0)
  if (!filtered.length) return <NoData />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={filtered} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={3} stroke="none">
          {filtered.map((d, i) => (
            <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}${unit}`} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function MultiBarChart({
  data,
  xKey,
  series,
  unit = "",
  stacked,
}: {
  data: Row[]
  xKey: string
  series: Series[]
  unit?: string
  stacked?: boolean
}) {
  if (!hasData(data, series.map((s) => s.key))) return <NoData />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ left: -12, right: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey={xKey} tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} formatter={(v) => `${v}${unit}`} />
        {series.length > 1 && <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />}
        {series.map((s, i) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.label}
            stackId={stacked ? "a" : undefined}
            fill={s.color ?? COLORS[i % COLORS.length]}
            radius={stacked && i < series.length - 1 ? [0, 0, 0, 0] : [6, 6, 0, 0]}
            maxBarSize={42}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

export function ColorBarChart({ data, xKey, dataKey, unit = "" }: { data: Row[]; xKey: string; dataKey: string; unit?: string }) {
  if (!hasData(data, [dataKey])) return <NoData />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ left: -12, right: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey={xKey} tick={{ ...axisTick, fontSize: 11 }} tickLine={false} axisLine={false} interval={0} />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} formatter={(v) => `${v}${unit}`} />
        <Bar dataKey={dataKey} radius={[8, 8, 0, 0]} maxBarSize={48}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function TrendChart({ data, xKey, series, unit = "" }: { data: Row[]; xKey: string; series: Series[]; unit?: string }) {
  if (!hasData(data, series.map((s) => s.key))) return <NoData />
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ left: -12, right: 8 }}>
        <defs>
          {series.map((s, i) => (
            <linearGradient key={s.key} id={`gb-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color ?? COLORS[i]} stopOpacity={0.35} />
              <stop offset="100%" stopColor={s.color ?? COLORS[i]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey={xKey} tick={axisTick} tickLine={false} axisLine={false} />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}${unit}`} />
        {series.length > 1 && <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />}
        {series.map((s, i) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color ?? COLORS[i]}
            strokeWidth={2.5}
            fill={`url(#gb-${s.key})`}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  )
}
