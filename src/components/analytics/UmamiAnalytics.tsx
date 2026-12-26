const DEFAULT_UMAMI_SRC = 'https://cloud.umami.is/script.js';
const DEFAULT_UMAMI_WEBSITE_ID = '7915dd2f-7fbd-4e59-b50d-5bd6fbdacd36';

export default function UmamiAnalytics() {
  const umamiSrc = (
    process.env.NEXT_PUBLIC_UMAMI_SRC ?? DEFAULT_UMAMI_SRC
  ).trim();
  const umamiId = (
    process.env.NEXT_PUBLIC_UMAMI_ID ?? DEFAULT_UMAMI_WEBSITE_ID
  ).trim();
  const umamiDomains = process.env.NEXT_PUBLIC_UMAMI_DOMAINS?.trim();

  if (!umamiSrc || !umamiId) {
    // Umami Analytics is explicitly disabled via empty env var
    return null;
  }

  return (
    <script
      defer
      src={umamiSrc}
      data-website-id={umamiId}
      {...(umamiDomains ? { 'data-domains': umamiDomains } : {})}
    />
  );
}
