'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
const HEARTBEAT_MS = 30_000;

function uuid(): string {
  return crypto.randomUUID();
}

function getVisitorId(): string {
  let id = localStorage.getItem('ss_visitor');
  if (!id) {
    id = uuid();
    localStorage.setItem('ss_visitor', id);
  }
  return id;
}

function getSessionId(): string {
  const now = Date.now();
  const raw = sessionStorage.getItem('ss_session');
  if (raw) {
    const { id, ts } = JSON.parse(raw) as { id: string; ts: number };
    if (now - ts < SESSION_TIMEOUT_MS) {
      sessionStorage.setItem('ss_session', JSON.stringify({ id, ts: now }));
      return id;
    }
  }
  const id = uuid();
  sessionStorage.setItem('ss_session', JSON.stringify({ id, ts: now }));
  return id;
}

function send(body: Record<string, unknown>, beacon = false) {
  if (beacon && 'sendBeacon' in navigator) {
    navigator.sendBeacon(
      '/api/track',
      new Blob([JSON.stringify(body)], { type: 'application/json' })
    );
    return;
  }
  void fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {});
}

export function useAnalytics() {
  const pathname = usePathname();
  const metaRef = useRef({ screen: '', language: '' });
  const visibleMsRef = useRef(0);
  const lastTickRef = useRef(Date.now());

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    metaRef.current = {
      screen: `${window.screen.width}x${window.screen.height}`,
      language: navigator.language,
    };

    const base = () => ({
      sessionId: getSessionId(),
      visitorId: getVisitorId(),
      path: pathname,
      ...metaRef.current,
    });

    send({ t: 'pageview', ...base() });

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        visibleMsRef.current += Date.now() - lastTickRef.current;
      }
      lastTickRef.current = Date.now();
      if (visibleMsRef.current >= HEARTBEAT_MS) {
        send({ t: 'heartbeat', ...base(), duration: Math.floor(visibleMsRef.current / 1000) });
        visibleMsRef.current = 0;
      }
    }, HEARTBEAT_MS);

    const onHide = () => {
      if (document.visibilityState === 'visible') {
        visibleMsRef.current += Date.now() - lastTickRef.current;
      }
      lastTickRef.current = Date.now();
      if (visibleMsRef.current >= 5_000) {
        send({ t: 'end', ...base(), duration: Math.floor(visibleMsRef.current / 1000) }, true);
      }
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onHide);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onHide);
    };
  }, [pathname]);
}
