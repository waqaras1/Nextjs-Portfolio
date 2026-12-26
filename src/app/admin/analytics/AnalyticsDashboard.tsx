'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export type DashboardData = {
  kpis: {
    visitors: number;
    sessions: number;
    views: number;
    avgDuration: number;
    bounceRate: number;
  };
  daily: { day: string; visitors: number; views: number }[];
  devices: { name: string; value: number }[];
  referrers: { name: string; value: number }[];
  countries: { name: string; value: number }[];
  recent: {
    sessionId: string;
    startedAt: string;
    duration: number;
    pageViews: number;
    device: string;
    country: string;
    referrer: string;
    lastPath: string;
  }[];
};

const EMERALD = '#10b981';
const PIE_COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#94a3b8', '#a78bfa'];

function formatDuration(s: number): string {
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return `${m}m ${s % 60}s`;
}

function Card({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 ${className}`}>
      <h2 className="mb-4 text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function AnalyticsDashboard({ data }: { data: DashboardData }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-bold">Site Analytics</h1>
        <p className="text-sm text-muted-foreground">Last 30 days</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[
          ['Visitors', data.kpis.visitors],
          ['Sessions', data.kpis.sessions],
          ['Page views', data.kpis.views],
          ['Avg duration', formatDuration(data.kpis.avgDuration)],
          ['Bounce rate', `${data.kpis.bounceRate}%`],
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
          </div>
        ))}
      </div>

      {/* Traffic chart */}
      <Card title="Visitors & page views" className="mt-6">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.daily}>
              <defs>
                <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={EMERALD} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={EMERALD} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} tickFormatter={(d: string) => d.slice(5)} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} width={32} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="views"
                name="Page views"
                stroke={EMERALD}
                fill="url(#viewsFill)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                name="Visitors"
                stroke="#0ea5e9"
                fill="transparent"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Devices */}
        <Card title="Devices">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.devices}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {data.devices.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1 text-sm">
            {data.devices.map((d, i) => (
              <li key={d.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 capitalize">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  {d.name}
                </span>
                <span className="tabular-nums text-muted-foreground">{d.value}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Referrers */}
        <Card title="Referral sources">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.referrers} layout="vertical">
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  width={80}
                  interval={0}
                />
                <Tooltip />
                <Bar dataKey="value" name="Views" fill={EMERALD} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Countries */}
        <Card title="Top countries">
          <ul className="space-y-2 text-sm">
            {data.countries.map((c) => (
              <li key={c.name} className="flex items-center justify-between">
                <span>{c.name}</span>
                <span className="tabular-nums text-muted-foreground">{c.value}</span>
              </li>
            ))}
            {data.countries.length === 0 && (
              <li className="text-muted-foreground">No data yet.</li>
            )}
          </ul>
        </Card>
      </div>

      {/* Recent sessions */}
      <Card title="Recent sessions" className="mt-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground uppercase">
                <th className="pb-2 pr-4 font-medium">Last page</th>
                <th className="pb-2 pr-4 font-medium">Country</th>
                <th className="pb-2 pr-4 font-medium">Device</th>
                <th className="pb-2 pr-4 font-medium">Source</th>
                <th className="pb-2 pr-4 font-medium">Views</th>
                <th className="pb-2 pr-4 font-medium">Duration</th>
                <th className="pb-2 font-medium">Started</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.map((s) => (
                <tr key={s.sessionId} className="border-b border-border/50 last:border-0">
                  <td className="py-2.5 pr-4 font-medium">{s.lastPath}</td>
                  <td className="py-2.5 pr-4">{s.country}</td>
                  <td className="py-2.5 pr-4 capitalize">{s.device}</td>
                  <td className="py-2.5 pr-4 capitalize">{s.referrer}</td>
                  <td className="py-2.5 pr-4 tabular-nums">{s.pageViews}</td>
                  <td className="py-2.5 pr-4 tabular-nums">{formatDuration(s.duration)}</td>
                  <td className="py-2.5 text-muted-foreground">
                    {new Date(s.startedAt).toLocaleString()}
                  </td>
                </tr>
              ))}
              {data.recent.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-muted-foreground">
                    No sessions recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );
}
