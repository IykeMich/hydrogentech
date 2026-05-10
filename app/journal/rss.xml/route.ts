import { essays } from "@/lib/journal-data";

const SITE_URL = "https://hydrogen.technology";

const escapeXml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });

export function GET() {
  const sorted = [...essays].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const buildDate = sorted[0] ? new Date(sorted[0].date).toUTCString() : new Date().toUTCString();

  const items = sorted
    .map((essay) => {
      const url = `${SITE_URL}/journal/${essay.slug}`;
      const pubDate = new Date(essay.date).toUTCString();
      const categories = essay.tags
        .map((t) => `<category>${escapeXml(t)}</category>`)
        .join("");
      return `    <item>
      <title>${escapeXml(essay.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(essay.summary)}</description>
      <author>noreply@hydrogen.technology (${escapeXml(essay.author)})</author>
      ${categories}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Hydrogen Technologies — Journal</title>
    <link>${SITE_URL}/journal</link>
    <description>Essays on systems, architecture, applied AI, and the discipline of engineering well.</description>
    <language>en-GB</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/journal/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
