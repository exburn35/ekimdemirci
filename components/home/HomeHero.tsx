import Link from "next/link";

const promises = [
  { title: "Tek muhatap", text: "Stratejiyi kuran da raporu anlatan da benim." },
  { title: "İki görünürlük birden", text: "Google sonuçları ve yapay zeka cevapları aynı planda." },
  { title: "Her ay sade bir rapor", text: "Ne yaptım, ne değişti, sırada ne var." },
];

const quickLinks = [
  { label: "Organik trafiğim düşüyor", href: "/seo-danismanligi" },
  { label: "ChatGPT'de görünmek istiyorum", href: "/geo-danismanligi" },
  { label: "Sitem teknik olarak sorunlu", href: "/seo-hizmetleri/teknik-seo" },
  { label: "Sektörüme özel strateji arıyorum", href: "/sektorel-seo-hizmetleri" },
  { label: "Bütçemi planlamak istiyorum", href: "/seo-danismanlik-fiyatlari" },
];

export default function HomeHero() {
  return (
    <section className="pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h1 className="ed-display text-[3.25rem] leading-[0.95] text-ed-ink sm:text-[4.5rem] lg:text-[5.75rem]">
              SEO ve GEO Uzmanı Ekim Demirci
            </h1>
            <p className="mt-8 text-[1.75rem] leading-snug text-ed-ink sm:text-[2rem]">
              Aranan değil, önerilen marka olun.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ed-ink-2">
              Müşterileriniz artık yalnızca Google&apos;a yazmıyor; aynı soruyu ChatGPT&apos;ye, Gemini&apos;ye,
              Perplexity&apos;ye de soruyor. Ben sitenizi bu iki dünyada da doğru anlaşılan, güven veren ve kaynak
              gösterilen bir yapıya kavuşturuyorum. Arada ajans katmanı yok: stratejiyi kuran da, uygulamayı takip eden
              de, sonucu size anlatan da benim.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/#analiz" className="ed-btn">
                Ücretsiz ön analiz iste
              </Link>
              <Link href="/#surec" className="ed-btn-line">
                Nasıl çalıştığımı görün
              </Link>
            </div>
          </div>

          <nav aria-labelledby="hizli-yonlendirme" className="lg:col-span-5 lg:pt-3">
            <div className="ed-rule-heavy pt-4">
              <h2 id="hizli-yonlendirme" className="ed-label text-base text-ed-muted">
                Sizi buraya ne getirdi?
              </h2>
              <ul className="mt-3">
                {quickLinks.map((link) => (
                  <li key={link.href} className="ed-hair border-b">
                    <Link
                      href={link.href}
                      className="group flex items-baseline justify-between gap-4 py-4 text-xl text-ed-ink transition-colors hover:text-ed-accent"
                    >
                      <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-current">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <ul className="ed-hair mt-14 grid grid-cols-1 border-t sm:grid-cols-3">
          {promises.map(({ title, text }, i) => (
            <li
              key={title}
              className={`ed-hair py-5 sm:px-6 ${i > 0 ? "border-t sm:border-l sm:border-t-0" : "sm:pl-0"}`}
            >
              <p className="ed-label text-lg text-ed-ink">{title}</p>
              <p className="mt-1 text-base leading-relaxed text-ed-ink-2">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
