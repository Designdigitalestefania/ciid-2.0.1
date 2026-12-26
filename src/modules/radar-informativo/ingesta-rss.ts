import type { RawPost } from "./pipeline.js";
import { log } from "../../observability/logger.js";

/** Ingesta real por RSS público, sin credenciales.
 *  Fuente inicial: Google Noticias México. Sustituible por fuentes directas. */
export function parseRss(xml: string, sourceId: string): RawPost[] {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  return items.map(([, block]) => {
    const pick = (tag: string) =>
      block.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`))?.[1]?.trim() ?? "";
    return {
      sourceId, platform: "web",
      text: pick("title"), url: pick("link"),
      publishedAt: pick("pubDate") ? new Date(pick("pubDate")).toISOString() : new Date().toISOString(),
    };
  }).filter(p => p.text.length > 0);
}

export async function ingestRss(url: string, sourceId: string, fetchFn: typeof fetch = fetch): Promise<RawPost[]> {
  const res = await fetchFn(url, { headers: { "user-agent": "CIID-2.0 Radar Informativo" } });
  if (!res.ok) throw new Error(`Ingesta RSS respondió ${res.status}`);
  const posts = parseRss(await res.text(), sourceId);
  log({ module: "radar-informativo", action: "ingesta-rss", result: `${posts.length} publicaciones de ${sourceId}` });
  return posts;
}
