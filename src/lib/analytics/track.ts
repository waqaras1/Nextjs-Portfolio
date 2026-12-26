import { z } from 'zod';

export const trackSchema = z.object({
  t: z.enum(['pageview', 'heartbeat', 'end']),
  sessionId: z.string().uuid(),
  visitorId: z.string().uuid(),
  path: z.string().max(512),
  screen: z.string().max(32).optional(),
  language: z.string().max(16).optional(),
  duration: z.number().int().min(0).max(86_400).optional(),
});

export type TrackPayload = z.infer<typeof trackSchema>;

const BOT_RE = /bot|crawler|spider|crawling|preview|lighthouse|headless|pingdom|uptime/i;

export function isBot(userAgent: string): boolean {
  return BOT_RE.test(userAgent);
}

const REFERRER_MAP: Array<[RegExp, string]> = [
  [/google\.|bing\.|duckduckgo\.|yahoo\.|search\./i, 'search'],
  [/t\.co|x\.com|twitter\.|linkedin\.|facebook\.|instagram\.|reddit\.|news\.ycombinator\.org/i, 'social'],
  [/github\.|dev\.to|medium\.|producthunt\./i, 'community'],
];

export function classifyReferrer(
  referrer: string | null,
  selfHost: string
): {
  referrer: string | null;
  source: string;
} {
  if (!referrer) return { referrer: null, source: 'direct' };
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    if (host === selfHost) return { referrer, source: 'direct' };
    for (const [re, source] of REFERRER_MAP) {
      if (re.test(host)) return { referrer, source };
    }
    return { referrer, source: host };
  } catch {
    return { referrer, source: 'other' };
  }
}
