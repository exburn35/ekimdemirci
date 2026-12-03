import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck, Layers, Sparkles } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import SeoSozluguClient from "./SeoSozluguClient";
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS, GLOSSARY_UPDATED } from "@/lib/seoGlossary";

const BASE = "https://ekimdemirci.com";
const URL = `${BASE}/seo-sozlugu`;
const COUNT = GLOSSARY_TERMS.length;
const COUNT_LABEL = `${Math.floor(COUNT / 10) * 10}+`;
const aiCount = GLOSSARY_TERMS.filter((t) => t.cat === "ai").length;

const title = `SEO Sözlüğü: A'dan Z'ye ${COUNT_LABEL} SEO ve GEO Terimi`;
const description = `SEO terimleri ve anlamları tek sayfada: canonical, backlink, Core Web Vitals, E-E-A-T, AI Overviews, GEO, llms.txt dahil ${COUNT} terimin sade ve güncel açıklaması.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/seo-sozlugu" },
  openGraph: { title: `${title} | Ekim Demirci`, description, url: URL, type: "website" },
  twitter: { title: `${title} | Ekim Demirci`, description },
};

const updatedLabel = new Date(GLOSSARY_UPDATED).toLocaleDateString("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const starter = [
  "seo",
  "serp",
  "anahtar-kelime",
  "arama-niyeti",
  "dizine-ekleme",
  "title-etiketi",
  "backlink",
  "ic-link",
  "canonical",
  "core-web-vitals",
  "e-e-a-t",
  "geo",
];

const faqs = [
  {
    q: "SEO sözlüğü nedir?",
    a: "SEO sözlüğü, arama motoru optimizasyonunda kullanılan teknik ve pazarlama terimlerini sade bir dille açıklayan başvuru kaynağıdır. Bu sözlükte klasik SEO kavramlarının yanında GEO, AI Overviews ve yapay zeka botları gibi yeni terimler de yer alıyor.",
  },
  {
    q: "SEO'ya yeni başlayan biri önce hangi terimleri öğrenmeli?",
    a: "Önce arama motorunun nasıl çalıştığını anlatan tarama, dizine ekleme ve SERP kavramlarını öğrenin. Ardından anahtar kelime, arama niyeti, title etiketi, iç link ve backlink gelir. Bu temel oturduktan sonra Core Web Vitals, canonical ve E-E-A-T gibi konulara geçmek çok daha kolay olur.",
  },
  {
    q: "SEO ile GEO arasındaki fark nedir?",
    a: "SEO, sitenizin Google gibi arama motorlarının sonuç listesinde üst sıralarda görünmesini hedefler. GEO ise ChatGPT, Gemini, Perplexity ve Google AI Overviews gibi yapay zeka cevaplarında markanızın doğru anlatılmasını ve kaynak olarak gösterilmesini hedefler. GEO, SEO'nun yerine geçmez; sağlam bir SEO temeli üzerine kurulur.",
  },
  {
    q: "Bu sözlükteki \"Yanlış bilinen\" ve \"Artık kullanılmıyor\" etiketleri ne anlama geliyor?",
    a: "\"Yanlış bilinen\" etiketi, SEO dünyasında sık tekrarlanan ama Google'ın açıklamalarıyla örtüşmeyen kavramları (anahtar kelime yoğunluğu, LSI kelimeler, Google Sandbox gibi) gösterir. \"Artık kullanılmıyor\" etiketi ise FID, SGE ve AMP gibi yerini başka bir şeye bırakmış ya da önemini yitirmiş kavramlar içindir.",
  },
  {
    q: "SEO terimleri neden İngilizce kullanılıyor?",
    a: "SEO araçlarının, Google dokümanlarının ve sektör kaynaklarının büyük kısmı İngilizce olduğu için birçok terim Türkçede de İngilizce haliyle yerleşti. Ben her terimi Türkçe karşılığıyla birlikte veriyorum ve İngilizce adını da altına ekliyorum; böylece hem araçlarda hem Türkçe kaynaklarda aynı kavramı tanıyabilirsiniz.",
  },
  {
    q: "Sözlük ne sıklıkla güncelleniyor?",
    a: `Google'ın yeni bir özellik, politika ya da metrik duyurduğu her önemli değişiklikte ilgili terimleri güncelliyorum. Sayfanın en son güncellendiği tarih ${updatedLabel}. Eksik gördüğünüz bir terim varsa iletişim sayfasından bana yazabilirsiniz.`,
  },
];

export default function Page() {
  const termSetSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${URL}#sozluk`,
    name: "SEO Sözlüğü",
    description,
    url: URL,
    inLanguage: "tr-TR",
    dateModified: GLOSSARY_UPDATED,
    author: { "@type": "Person", name: "Ekim Demirci", url: `${BASE}/hakkimda` },
    hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${URL}#${t.slug}`,
      name: t.term,
      ...(t.en ? { alternateName: t.en } : {}),
      description: t.desc,
      url: `${URL}#${t.slug}`,
      inDefinedTermSet: `${URL}#sozluk`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const termName = (slug: string) =>
    GLOSSARY_TERMS.find((t) => t.slug === slug)?.term.replace(/\s*\(.*\)$/, "") ?? slug;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(termSetSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Breadcrumb items={[{ name: "SEO Sözlüğü", href: "/seo-sozlugu" }]} />

      <div className="relative bg-canvas pb-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(#161b2e0f_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Giriş */}
          <header className="pt-6">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink-soft shadow-card">
              <BookOpen className="h-4 w-4 text-brand" />
              SEO ve GEO terimleri
            </p>
            <h1 className="text-4xl font-black leading-[1.15] tracking-tight text-ink md:text-5xl lg:text-6xl">
              SEO Sözlüğü: A&apos;dan Z&apos;ye SEO ve GEO Terimleri
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Müşterilerimle yaptığım toplantılarda en sık duyduğum cümle şu: &ldquo;Raporu okudum ama terimlerin yarısını
              anlamadım.&rdquo; Bu sözlüğü o yüzden hazırladım. Canonical&apos;dan crawl budget&apos;a, E-E-A-T&apos;den
              AI Overviews&apos;a kadar {COUNT} SEO terimini, teknik bilgisi olmayan birinin de anlayacağı sade bir dille
              açıkladım. Her tanımı Google&apos;ın kendi dokümanlarıyla karşılaştırdım; yanlış bilinen ve artık
              kullanılmayan kavramları da ayrıca işaretledim.
            </p>
          </header>

          {/* Kısa cevap */}
          <div className="mt-8 rounded-2xl border border-line bg-white p-5 shadow-card md:p-6">
            <p className="text-base leading-relaxed text-ink md:text-lg">
              <span className="mr-1.5 font-bold text-brand">Kısa cevap:</span>
              SEO sözlüğü, arama motoru optimizasyonunda kullanılan terimleri ve anlamlarını bir arada sunan başvuru
              kaynağıdır. Bu sayfada {GLOSSARY_CATEGORIES.length} kategoride {COUNT} terim var; {aiCount} tanesi GEO ve
              yapay zeka aramasıyla ilgili yeni kavramlar. Her terimin kendi bağlantısı olduğu için istediğiniz tanımı
              doğrudan paylaşabilirsiniz.
            </p>
          </div>

          {/* Özet bilgiler */}
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">Terim sayısı</dt>
                <dd className="text-lg font-bold text-ink">{COUNT} terim, {GLOSSARY_CATEGORIES.length} kategori</dd>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent-dark">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">GEO ve yapay zeka</dt>
                <dd className="text-lg font-bold text-ink">{aiCount} yeni nesil terim</dd>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-canvas-alt text-ink-soft">
                <CalendarCheck className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">Son güncelleme</dt>
                <dd className="text-lg font-bold text-ink">
                  <time dateTime={GLOSSARY_UPDATED}>{updatedLabel}</time>
                </dd>
              </div>
            </div>
          </dl>

          {/* Yeni başlayanlar */}
          <section className="mt-10" aria-labelledby="baslangic">
            <h2 id="baslangic" className="text-2xl font-bold text-ink md:text-3xl">
              Yeni başlıyorsanız önce bu 12 terimi okuyun
            </h2>
            <p className="mt-2 text-ink-soft">
              SEO&apos;yu anlamak için hepsini ezberlemeniz gerekmiyor. Aşağıdaki terimler, geri kalan her şeyin üzerine
              kurulduğu temel. Tıklayınca doğrudan tanıma gidersiniz.
            </p>
            <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {starter.map((slug, i) => (
                <li key={slug}>
                  <a
                    href={`#${slug}`}
                    className="flex h-full items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-3 text-sm font-semibold text-ink shadow-card transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-light text-xs font-bold text-brand">
                      {i + 1}
                    </span>
                    {termName(slug)}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Sözlük */}
          <section className="mt-14" aria-label="Terimler">
            <SeoSozluguClient />
          </section>

          {/* Nasıl hazırladım */}
          <section className="mt-20 rounded-3xl border border-line bg-white p-6 shadow-card md:p-10" aria-labelledby="yontem">
            <h2 id="yontem" className="text-2xl font-bold text-ink md:text-3xl">
              Bu sözlüğü nasıl hazırladım?
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
              <p>
                Türkçe SEO sözlüklerinin çoğu yıllar önce yazılmış ve o günden beri dokunulmamış durumda. Hâlâ FID&apos;yi
                güncel bir metrik, &ldquo;LSI kelimeleri&rdquo; bir sıralama formülü gibi anlatan sayfalar görüyorum. Bu
                sözlükte her tanımı Google Search Central dokümanları, Google&apos;ın resmi duyuruları ve kendi müşteri
                projelerimde gördüklerimle karşılaştırarak yazdım.
              </p>
              <p>
                Kesin bilgi olmayan yerde kesin konuşmadım. Örneğin dwell time&apos;ın sıralama faktörü olduğu çok
                söylenir, ama Google bunu teyit etmedi; tanımda da bunu açıkça belirttim. Yapay zeka aramasıyla ilgili
                terimleri ise ayrı bir kategoride topladım, çünkü bugün bir markanın görünürlüğü artık yalnızca Google
                sıralamasıyla ölçülmüyor.
              </p>
            </div>
          </section>

          {/* SSS */}
          <section className="mt-16" aria-labelledby="sss">
            <h2 id="sss" className="text-2xl font-bold text-ink md:text-3xl">
              Sık sorulan sorular
            </h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
              {faqs.map((f) => (
                <details key={f.q} className="group p-5 md:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink md:text-lg">
                    <h3>{f.q}</h3>
                    <span className="shrink-0 text-2xl leading-none text-brand transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="mt-16 rounded-3xl bg-night p-8 text-white md:p-12">
            <h2 className="text-2xl font-bold md:text-3xl">Terimleri öğrendiniz, sıra sitenizde</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/80">
              Sözlükteki kavramların sitenizde nasıl karşılık bulduğunu görmek isterseniz, sitenizi teknik SEO, içerik ve
              yapay zeka görünürlüğü açısından inceleyip size sade bir yol haritası çıkarabilirim.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/audit-talebi"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-canvas"
              >
                Ücretsiz ön analiz iste <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Detaylı rehberleri oku
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
