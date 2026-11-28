"use client";

import { useEffect, useState } from "react";
import { withBase } from "@/lib/base-path";
import index from "@/lib/search-index.json";

type Entry = {
  route: string;
  title: string;
  description: string;
  text: string;
};

const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Accent-insensitive search over every page's title, description and text (index built from the site itself). */
function search(query: string) {
  const terms = fold(query)
    .split(/\s+/)
    .filter((t) => t.length > 1);
  if (!terms.length) return [];
  return (index as Entry[])
    .map((e) => {
      const title = fold(e.title);
      const body = fold(`${e.description} ${e.text}`);
      let score = 0;
      for (const t of terms) {
        if (!title.includes(t) && !body.includes(t)) return null;
        score += (title.includes(t) ? 10 : 0) + body.split(t).length - 1;
      }
      const at = body.indexOf(terms[0]);
      const plain = `${e.description} ${e.text}`;
      const start = Math.max(0, at - 80);
      const snippet =
        (start > 0 ? "…" : "") + plain.slice(start, start + 220).trim() + "…";
      return { ...e, score, snippet };
    })
    .filter((r): r is Entry & { score: number; snippet: string } => r !== null)
    .sort((a, b) => b.score - a.score);
}

export function SearchResults() {
  const [query, setQuery] = useState<string | null>(null);

  useEffect(() => {
    const read = () =>
      setQuery(new URLSearchParams(window.location.search).get("s") ?? "");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  if (query === null) return null;
  const results = search(query);

  return (
    <div className="gf-search-page">
      <form
        method="get"
        action={withBase("/buscar")}
        role="search"
        className="gf-search-page-form"
      >
        <input
          name="s"
          defaultValue={query}
          placeholder="Buscar en la web…"
          aria-label="Buscar"
        />
        <button type="submit">Buscar</button>
      </form>
      {query.trim() === "" ? (
        <p className="gf-search-page-count">
          Escriba lo que busca: un servicio, un trámite, una noticia…
        </p>
      ) : (
        <>
          <p className="gf-search-page-count">
            {results.length === 0
              ? `No hemos encontrado resultados para «${query}».`
              : `${results.length} resultado${results.length === 1 ? "" : "s"} para «${query}»`}
          </p>
          <ol className="gf-search-page-list">
            {results.map((r) => (
              <li key={r.route}>
                <a href={withBase(r.route)}>{r.title}</a>
                <p>{r.snippet}</p>
              </li>
            ))}
          </ol>
          {results.length === 0 && (
            <p>
              ¿No encuentra lo que busca?{" "}
              <a href={withBase("/contactar")}>Contacte con nosotros</a> o
              llámenos al <a href="tel:+34922975075">922 975 075</a>.
            </p>
          )}
        </>
      )}
    </div>
  );
}
