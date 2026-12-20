import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site
    ? site.toString().replace(/\/$/, "")
    : "https://pinck-smile.pincksmile.workers.dev";
  const host = new URL(siteUrl).host;

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /404

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: YandexBot
Allow: /

# Host
Host: ${host}

# Sitemaps
Sitemap: ${siteUrl}/sitemap-index.xml
Sitemap: ${siteUrl}/sitemap.xml
Sitemap: ${siteUrl}/sitemap-0.xml
`;

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
