import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const axisStyle = { fontSize: 12, fill: "var(--color-on-surface-variant)", fontFamily: "var(--font-sans)" };

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number | string; color?: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-high px-3 py-2 text-label-sm shadow-lg">
      {label && <p className="mb-1 text-on-surface-variant">{label}</p>}
      {payload.map((entry, i) => (
        <p key={i} className="flex items-center gap-2 font-variant-numeric-tabular text-on-surface">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

interface SeriesBar {
  key: string;
  color: string;
  name?: string;
  radius?: number;
}

function SimpleBarChart({
  data,
  xKey,
  bars,
  height = 260,
  showLegend = false,
}: {
  data: Array<Record<string, unknown>>;
  xKey: string;
  bars: SeriesBar[];
  height?: number;
  showLegend?: boolean;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-outline-variant)" strokeDasharray="3 3" />
        <XAxis dataKey={xKey} tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={40} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--color-surface-container-high)" }} />
        {showLegend && <Legend wrapperStyle={{ fontSize: 12, color: "var(--color-on-surface-variant)" }} />}
        {bars.map((b) => (
          <Bar key={b.key} dataKey={b.key} name={b.name ?? b.key} fill={b.color} radius={[4, 4, 0, 0]} maxBarSize={36} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

interface SeriesLine {
  key: string;
  color: string;
  name?: string;
}

function SimpleLineChart({
  data,
  xKey,
  lines,
  height = 260,
  showLegend = false,
  area = false,
}: {
  data: Array<Record<string, unknown>>;
  xKey: string;
  lines: SeriesLine[];
  height?: number;
  showLegend?: boolean;
  area?: boolean;
}) {
  const Chart = area ? AreaChart : LineChart;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <Chart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-outline-variant)" strokeDasharray="3 3" />
        <XAxis dataKey={xKey} tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={40} />
        <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--color-outline-variant)" }} />
        {showLegend && <Legend wrapperStyle={{ fontSize: 12, color: "var(--color-on-surface-variant)" }} />}
        {lines.map((l) =>
          area ? (
            <Area
              key={l.key}
              type="monotone"
              dataKey={l.key}
              name={l.name ?? l.key}
              stroke={l.color}
              fill={l.color}
              fillOpacity={0.15}
              strokeWidth={2}
              dot={false}
            />
          ) : (
            <Line
              key={l.key}
              type="monotone"
              dataKey={l.key}
              name={l.name ?? l.key}
              stroke={l.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ),
        )}
      </Chart>
    </ResponsiveContainer>
  );
}

export { SimpleBarChart, SimpleLineChart, ChartTooltip };
