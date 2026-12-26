import { createHash } from 'crypto';
import { createAdminCookieValue, ADMIN_COOKIE_MAX_AGE, ADMIN_COOKIE_NAME } from '@/middleware';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > MAX_ATTEMPTS;
}

function timingSafeEqual(a: string, b: string): boolean {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return ha.length === hb.length && ha.equals(hb);
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (rateLimited(ip)) {
    return Response.json({ error: 'Too many attempts. Try again later.' }, { status: 429 });
  }

  const { passcode } = (await req.json().catch(() => ({}))) as { passcode?: string };
  const expected = process.env.ADMIN_PASSCODE;
  if (!expected || !passcode || !timingSafeEqual(passcode, expected)) {
    return Response.json({ error: 'Incorrect passcode.' }, { status: 401 });
  }

  const token = await createAdminCookieValue();
  const res = Response.json({ ok: true });
  res.headers.append(
    'Set-Cookie',
    `${ADMIN_COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${ADMIN_COOKIE_MAX_AGE}`
  );
  return res;
}
