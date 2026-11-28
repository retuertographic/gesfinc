// Builds src/lib/search-index.json from the prerendered pages, for the site's own search (/buscar).
// Usage: npm run build && node scripts/build-search-index.mjs && npm run build
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const ROUTES = readFileSync("src/lib/site.ts", "utf8").match(/"\/[^"]*"/g).map((s) => s.slice(1, -1));
const decode = (s) =>
  s
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const index = [];
for (const route of ROUTES) {
  const file = `.next/server/app/${route === "/" ? "index" : route.slice(1)}.html`;
  if (!existsSync(file)) continue;
  const html = readFileSync(file, "utf8");
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? route).replace(/\s+[–-]\s+Gesfinc Canarias$/, "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? html;
  const text = decode(
    main
      .replace(/<(script|style|svg|header|footer|nav|form)[\s\S]*?<\/\1>/g, " ")
      // Repeated on every page: the header top bar and the footer's "Sala de Juntas" band.
      .replace(/<div class="gf-topbar">[\s\S]*?<\/ul><\/div>/g, " ")
      .replace(/<section class="gf-meeting">[\s\S]*?<\/section>/g, " ")
      .replace(/<div class="gf-copy[\s\S]*$/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " "),
  ).trim();
  index.push({ route, title, description, text: text.slice(0, 4000) });
}
writeFileSync("src/lib/search-index.json", JSON.stringify(index));
console.log(`search index: ${index.length} pages`);
