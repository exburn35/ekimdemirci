"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight, Link2 } from "lucide-react";
import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
  type GlossaryCategory,
  type GlossaryTerm,
} from "@/lib/seoGlossary";

const TR_ALPHABET = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ".split("");

const catLabel = (id: GlossaryCategory) => GLOSSARY_CATEGORIES.find((c) => c.id === id)?.label ?? id;
const termBySlug = new Map(GLOSSARY_TERMS.map((t) => [t.slug, t]));

function firstLetter(term: string) {
  const ch = term.charAt(0).toLocaleUpperCase("tr-TR");
  return /[0-9]/.test(ch) ? "0-9" : ch;
}

// Türkçe karakterli/karaktersiz yazımı eşitle: "ınp" = "inp", "ölçüm" = "olcum".
const FOLD: Record<string, string> = { ı: "i", ş: "s", ğ: "g", ü: "u", ö: "o", ç: "c", â: "a", î: "i", û: "u" };
function normalize(s: string) {
  return s.toLocaleLowerCase("tr-TR").replace(/[ışğüöçâîû]/g, (c) => FOLD[c] ?? c);
}

const sortedTerms = [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term, "tr"));

function TermCard({ t, onJump }: { t: GlossaryTerm; onJump: (slug: string) => void }) {
  return (
    <article
      id={t.slug}
      className="group scroll-mt-[250px] rounded-2xl border border-line bg-white p-5 shadow-card transition-colors target:border-brand target:ring-2 target:ring-brand/20 md:p-6"
    >
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-canvas-alt px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
          {catLabel(t.cat)}
        </span>
        {t.status === "eski" && (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
            Artık kullanılmıyor
          </span>
        )}
        {t.status === "mit" && (
          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
            Yanlış bilinen
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold leading-snug text-ink md:text-xl">
        <a href={`#${t.slug}`} className="inline-flex items-center gap-1.5 hover:text-brand">
          <dfn className="not-italic">{t.term}</dfn>
          <Link2 className="h-3.5 w-3.5 shrink-0 text-ink-faint opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
        </a>
      </h3>
      {t.en && !t.term.toLocaleLowerCase("en").includes(t.en.toLocaleLowerCase("en")) && (
        <p className="mt-0.5 text-sm italic text-ink-muted" lang="en">
          {t.en}
        </p>
      )}

      <p className="mt-3 text-[15px] leading-relaxed text-ink-soft md:text-base">{t.desc}</p>

      {(t.related?.length || t.link) && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-sm">
          {t.related?.length ? <span className="text-xs font-semibold text-ink-muted">İlgili:</span> : null}
          {t.related?.map((slug) => {
            const r = termBySlug.get(slug);
            if (!r) return null;
            return (
              <a
                key={slug}
                href={`#${slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onJump(slug);
                }}
                className="rounded-full border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-ink-soft transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand"
              >
                {r.term.replace(/\s*\(.*\)$/, "")}
              </a>
            );
          })}
          {t.link && (
            <Link
              href={t.link.href}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              {t.link.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
}

export default function SeoSozluguClient() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<GlossaryCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return sortedTerms.filter((t) => {
      if (cat !== "all" && t.cat !== cat) return false;
      if (!q) return true;
      return (
        normalize(t.term).includes(q) ||
        (t.en ? normalize(t.en).includes(q) : false) ||
        normalize(t.desc).includes(q)
      );
    });
  }, [query, cat]);

  const grouped = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    for (const t of filtered) {
      const l = firstLetter(t.term);
      if (!map.has(l)) map.set(l, []);
      map.get(l)!.push(t);
    }
    const order = ["0-9", ...TR_ALPHABET];
    return [...map.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  }, [filtered]);

  const activeLetters = new Set(grouped.map(([l]) => l));

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }, []);

  // İlgili terim linkleri: terim filtre yüzünden gizliyse filtreleri temizleyip sonra kaydır.
  const jumpToTerm = useCallback(
    (slug: string) => {
      history.replaceState(null, "", `#${slug}`);
      if (!scrollToId(slug) || document.getElementById(slug)?.offsetParent === null) {
        setQuery("");
        setCat("all");
        setTimeout(() => scrollToId(slug), 60);
      }
    },
    [scrollToId]
  );

  // Dışarıdan #terim ile gelindiğinde, terim görünmüyorsa filtreleri sıfırla.
  useEffect(() => {
    const onHash = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      if (slug && termBySlug.has(slug) && !document.getElementById(slug)) {
        setQuery("");
        setCat("all");
        setTimeout(() => scrollToId(slug), 60);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [scrollToId]);

  const catCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const t of GLOSSARY_TERMS) m.set(t.cat, (m.get(t.cat) ?? 0) + 1);
    return m;
  }, []);

  return (
    <div id="sozluk">
      {/* Araç çubuğu */}
      <div className="sticky top-20 z-20 lg:top-[70px] -mx-4 border-b border-line bg-canvas/95 px-4 pb-3 pt-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Terim ara: canonical, INP, GEO, backlink…"
            aria-label="Sözlükte terim ara"
            className="block w-full rounded-xl border border-line bg-white py-3 pl-12 pr-11 text-base text-ink placeholder:text-ink-faint focus:border-brand/50 focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Aramayı temizle"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          <button
            type="button"
            onClick={() => setCat("all")}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              cat === "all" ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-soft hover:border-brand/40"
            }`}
          >
            Tümü ({GLOSSARY_TERMS.length})
          </button>
          {GLOSSARY_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                cat === c.id ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-soft hover:border-brand/40"
              }`}
            >
              {c.label} ({catCounts.get(c.id) ?? 0})
            </button>
          ))}
        </div>

        <nav aria-label="Harfe göre git" className="mt-2 flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {TR_ALPHABET.map((l) => {
            const on = activeLetters.has(l);
            return (
              <a
                key={l}
                href={on ? `#harf-${l}` : undefined}
                onClick={(e) => {
                  if (!on) return;
                  e.preventDefault();
                  scrollToId(`harf-${l}`);
                }}
                aria-disabled={!on}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                  on ? "text-ink-soft hover:bg-brand-light hover:text-brand" : "pointer-events-none text-ink-faint/50"
                }`}
              >
                {l}
              </a>
            );
          })}
        </nav>
      </div>

      <p className="mt-5 text-sm text-ink-muted" aria-live="polite">
        {filtered.length === GLOSSARY_TERMS.length
          ? `${GLOSSARY_TERMS.length} terimin tamamı gösteriliyor.`
          : `${filtered.length} terim bulundu.`}
      </p>

      {grouped.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-line bg-white p-10 text-center shadow-card">
          <p className="text-lg font-semibold text-ink">&ldquo;{query}&rdquo; için sonuç bulamadım.</p>
          <p className="mt-2 text-ink-muted">
            Farklı bir yazım deneyebilir ya da kategori filtresini kaldırabilirsiniz. Eksik gördüğünüz bir terim varsa{" "}
            <Link href="/iletisim" className="font-semibold text-brand hover:underline">
              bana yazın
            </Link>
            , sözlüğe ekleyeyim.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-12">
          {grouped.map(([letter, items]) => (
            <section key={letter} id={`harf-${letter}`} className="scroll-mt-[250px]" aria-labelledby={`baslik-${letter}`}>
              <div className="mb-5 flex items-baseline gap-3 border-b border-line pb-3">
                <h2 id={`baslik-${letter}`} className="text-3xl font-black text-ink md:text-4xl">
                  {letter}
                </h2>
                <span className="text-sm text-ink-muted">{items.length} terim</span>
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {items.map((t) => (
                  <TermCard key={t.slug} t={t} onJump={jumpToTerm} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
