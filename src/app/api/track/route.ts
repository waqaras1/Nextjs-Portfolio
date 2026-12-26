import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { UAParser } from 'ua-parser-js';
import { sql } from '@/lib/analytics/db';
import { classifyReferrer, isBot, trackSchema } from '@/lib/analytics/track';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: Request) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
  }

  try {
    const origin = req.headers.get('origin');
    if (origin && origin !== new URL(req.url).origin) {
      return Response.json({ ok: true });
    }

    const body = await req.json().catch(() => null);
    const parsed = trackSchema.safeParse(body);
    if (!parsed.success) return Response.json({ ok: true });
    const event = parsed.data;

    const h = await headers();
    const ua = h.get('user-agent') ?? '';
    if (isBot(ua)) return Response.json({ ok: true });

    const { device, browser, os } = UAParser(ua);
    const deviceType =
      device.type === 'mobile' ? 'mobile' : device.type === 'tablet' ? 'tablet' : 'desktop';
    const geo = {
      country: h.get('x-vercel-ip-country'),
      region: h.get('x-vercel-ip-country-region'),
      city: h.get('x-vercel-ip-city'),
      timezone: h.get('x-vercel-ip-timezone'),
    };
    const { referrer, source } = classifyReferrer(
      h.get('referer'),
      new URL(req.url).hostname.replace(/^www\./, '')
    );

    if (event.t === 'pageview') {
      await sql`
        INSERT INTO page_views
          (session_id, visitor_id, path, referrer, referrer_source,
           country, region, city, timezone, device_type, browser, os,
           user_agent, screen, language)
        VALUES (
          ${event.sessionId}::uuid, ${event.visitorId}::uuid, ${event.path},
          ${referrer}, ${source},
          ${geo.country}, ${geo.region}, ${geo.city}, ${geo.timezone},
          ${deviceType}, ${browser.name ?? null}, ${os.name ?? null},
          ${ua.slice(0, 512)}, ${event.screen ?? null}, ${event.language ?? null}
        )`;

      await sql`
        INSERT INTO sessions
          (session_id, visitor_id, country, device_type, referrer_source)
        VALUES (
          ${event.sessionId}::uuid, ${event.visitorId}::uuid,
          ${geo.country}, ${deviceType}, ${source}
        )
        ON CONFLICT (session_id) DO UPDATE SET
          last_seen_at = now(),
          page_view_count = sessions.page_view_count + 1,
          is_bounce = false`;
    } else {
      const duration = event.duration ?? 0;
      await sql`
        UPDATE sessions SET
          last_seen_at = now(),
          duration_seconds = GREATEST(sessions.duration_seconds, ${duration})
        WHERE session_id = ${event.sessionId}::uuid`;
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error('[track]', err);
    return Response.json({ ok: true });
  }
}
