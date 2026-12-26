import { sql } from '@/lib/analytics/db';
import AnalyticsDashboard, { type DashboardData } from './AnalyticsDashboard';

export const dynamic = 'force-dynamic';

type Row = Record<string, unknown>;

function num(v: unknown): number {
  return Number(v ?? 0);
}

export default async function AnalyticsPage() {
  const [kpiRows, dailyRows, deviceRows, referrerRows, countryRows, recentRows] =
    (await Promise.all([
      sql`SELECT
            (SELECT COUNT(DISTINCT visitor_id) FROM page_views WHERE created_at > now() - interval '30 days') AS visitors,
            (SELECT COUNT(*) FROM sessions WHERE started_at > now() - interval '30 days') AS sessions,
            (SELECT COUNT(*) FROM page_views WHERE created_at > now() - interval '30 days') AS views,
            (SELECT COALESCE(ROUND(AVG(duration_seconds)), 0) FROM sessions WHERE started_at > now() - interval '30 days' AND page_view_count > 1) AS avg_duration,
            (SELECT COALESCE(ROUND(100.0 * COUNT(*) FILTER (WHERE is_bounce) / GREATEST(COUNT(*), 1)), 0) FROM sessions WHERE started_at > now() - interval '30 days') AS bounce_rate`,
      sql`SELECT to_char(date_trunc('day', created_at), 'YYYY-MM-DD') AS day,
                 COUNT(DISTINCT visitor_id) AS visitors,
                 COUNT(*) AS views
          FROM page_views
          WHERE created_at > now() - interval '30 days'
          GROUP BY 1 ORDER BY 1`,
      sql`SELECT device_type, COUNT(*) AS count
          FROM page_views WHERE created_at > now() - interval '30 days'
          GROUP BY 1 ORDER BY 2 DESC`,
      sql`SELECT referrer_source AS source, COUNT(*) AS count
          FROM page_views WHERE created_at > now() - interval '30 days'
          GROUP BY 1 ORDER BY 2 DESC LIMIT 8`,
      sql`SELECT COALESCE(country, 'Unknown') AS country, COUNT(DISTINCT visitor_id) AS visitors
          FROM page_views WHERE created_at > now() - interval '30 days'
          GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
      sql`SELECT s.session_id, s.started_at, s.duration_seconds, s.page_view_count,
                 s.device_type, s.country, s.referrer_source,
                 (SELECT path FROM page_views pv WHERE pv.session_id = s.session_id ORDER BY pv.created_at DESC LIMIT 1) AS last_path
          FROM sessions s
          ORDER BY s.started_at DESC LIMIT 15`,
    ])) as Row[][];

  const k = (kpiRows[0] ?? {}) as Row;
  const data: DashboardData = {
    kpis: {
      visitors: num(k.visitors),
      sessions: num(k.sessions),
      views: num(k.views),
      avgDuration: num(k.avg_duration),
      bounceRate: num(k.bounce_rate),
    },
    daily: dailyRows.map((r) => ({
      day: String(r.day),
      visitors: num(r.visitors),
      views: num(r.views),
    })),
    devices: deviceRows.map((r) => ({ name: String(r.device_type), value: num(r.count) })),
    referrers: referrerRows.map((r) => ({ name: String(r.source), value: num(r.count) })),
    countries: countryRows.map((r) => ({ name: String(r.country), value: num(r.visitors) })),
    recent: recentRows.map((r) => ({
      sessionId: String(r.session_id),
      startedAt: String(r.started_at),
      duration: num(r.duration_seconds),
      pageViews: num(r.page_view_count),
      device: String(r.device_type ?? '—'),
      country: String(r.country ?? '—'),
      referrer: String(r.referrer_source ?? '—'),
      lastPath: String(r.last_path ?? '—'),
    })),
  };

  return <AnalyticsDashboard data={data} />;
}
