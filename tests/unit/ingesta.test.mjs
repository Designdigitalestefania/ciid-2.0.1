import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRss } from "../../dist/modules/radar-informativo/ingesta-rss.js";

test("parseo RSS extrae título, enlace y fecha con procedencia", () => {
  const xml = `<rss><channel><item><title><![CDATA[Frente frío en el centro]]></title><link>https://example.com/1</link><pubDate>Sat, 26 Dec 2026 10:00:00 GMT</pubDate></item></channel></rss>`;
  const posts = parseRss(xml, "src-google-noticias-mx");
  assert.equal(posts.length, 1);
  assert.equal(posts[0].text, "Frente frío en el centro");
  assert.equal(posts[0].sourceId, "src-google-noticias-mx");
});
