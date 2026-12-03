import Link from "next/link";
import { ArrowRight, MessageSquareText, Search, UserRound, Sparkles, LineChart, Link2, Check } from "lucide-react";

const promises = [
  { icon: UserRound, text: "Tek muhatap: doğrudan benimle" },
  { icon: Sparkles, text: "Google ve yapay zeka görünürlüğü birlikte" },
  { icon: LineChart, text: "Her ay sade, anlaşılır rapor" },
];

const quickLinks = [
  { label: "Organik trafiğim düşüyor", href: "/seo-danismanligi" },
  { label: "ChatGPT'de görünmek istiyorum", href: "/geo-danismanligi" },
  { label: "Sitem teknik olarak sorunlu", href: "/seo-hizmetleri/teknik-seo" },
  { label: "Sektörüme özel strateji", href: "/sektorel-seo-hizmetleri" },
  { label: "Bütçemi planlamak istiyorum", href: "/seo-danismanlik-fiyatlari" },
];

const engines = ["Google", "ChatGPT", "Gemini", "Perplexity"];

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]" aria-hidden="true">
      <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-br from-brand/10 via-transparent to-accent/10 blur-2xl" />

      {/* Google sonuç kartı */}
      <div className="relative rounded-3xl border border-line bg-white p-5 shadow-lift">
        <div className="flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-brand" />
          <span className="truncate text-sm text-ink">seo danışmanı istanbul</span>
          <span className="ml-auto h-4 w-px animate-pulse bg-ink/60" />
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-2xl border border-brand/25 bg-brand-light/60 p-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">S</span>
              <span className="text-xs text-ink-muted">siteniz.com › seo-danismanligi</span>
              <span className="ml-auto rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-white">İlk sırada</span>
            </div>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-brand">
              SEO Danışmanlığı | Google ve Yapay Zekada Görünürlük
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-ink/10" />
              <div className="h-1.5 w-4/5 rounded bg-ink/10" />
            </div>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="px-3.5 opacity-60">
              <div className="h-1.5 w-28 rounded bg-ink/15" />
              <div className="mt-2 h-2.5 w-3/4 rounded bg-ink/15" />
              <div className="mt-2 h-1.5 w-full rounded bg-ink/10" />
            </div>
          ))}
        </div>
      </div>

      {/* Yapay zeka cevap kartı */}
      <div className="relative -mt-10 ml-6 rounded-3xl border border-line bg-white p-5 shadow-lift sm:ml-14 sm:-mr-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink-muted">
          <MessageSquareText className="h-4 w-4 text-accent" /> Yapay zeka cevabı
        </div>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-canvas px-3.5 py-2 text-[13px] leading-snug text-ink">
          İstanbul&apos;da güvenilir bir SEO danışmanı önerir misin?
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-ink/10" />
          <div className="h-1.5 w-11/12 rounded bg-ink/10" />
          <div className="h-1.5 w-2/3 rounded bg-ink/10" />
        </div>
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-light px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
            <Link2 className="h-3 w-3" /> Kaynak: siteniz.com
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink-muted">
            <Check className="h-3 w-3 text-accent" /> Markanız önerildi
          </span>
        </div>
      </div>

      {/* Platformlar */}
      <div className="relative mt-5 flex flex-wrap justify-center gap-2">
        {engines.map((e) => (
          <span key={e} className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-soft shadow-card">
            {e}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-canvas pt-28 pb-14 md:pt-36 md:pb-14">
      {/* Yumuşak arka plan dokusu */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#161b2e0f_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[520px] rounded-full bg-brand/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 left-[-12%] h-[320px] w-[420px] rounded-full bg-accent/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="tracking-tight">
              <h1 className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink-soft shadow-card">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                SEO ve GEO Uzmanı Ekim Demirci
              </h1>
              <p className="block text-[40px] font-bold leading-[1.18] text-ink sm:text-5xl lg:text-[60px]">
                Aranan değil,{" "}
                <span className="relative whitespace-nowrap text-brand">
                  önerilen
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 12"
                    className="absolute -bottom-2 left-0 h-3 w-full text-accent/60"
                    preserveAspectRatio="none"
                  >
                    <path d="M2 9c40-6 120-8 196-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                marka olun.
              </p>
            </div>

            <p className="mt-7 text-lg leading-relaxed text-ink-soft">
              Müşterileriniz artık yalnızca Google&apos;a yazmıyor; aynı soruyu ChatGPT&apos;ye, Gemini&apos;ye,
              Perplexity&apos;ye de soruyor. Ben sitenizi bu iki dünyada da doğru anlaşılan, güven veren ve kaynak
              gösterilen bir yapıya kavuşturuyorum. Arada ajans katmanı yok: stratejiyi kuran da, uygulamayı takip eden
              de, sonucu size anlatan da benim.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#analiz"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(61,61,214,0.6)] transition-all hover:bg-brand-dark"
              >
                Ücretsiz ön analiz iste
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/#surec"
                className="inline-flex items-center justify-center rounded-full border border-line-strong bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:border-ink/30"
              >
                Nasıl çalıştığımı görün
              </Link>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3">
              {promises.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-sm font-medium text-ink-soft">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand">
                    <Icon className="h-4 w-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Google + yapay zeka görünürlüğü illüstrasyonu */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* İhtiyaca göre hızlı yönlendirme */}
        <div className="mt-14 rounded-2xl border border-line bg-white/80 p-4 shadow-card backdrop-blur sm:p-5">
          <p className="mb-3 text-sm font-semibold text-ink">Sizi buraya ne getirdi?</p>
          <div className="flex flex-wrap gap-2">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand"
              >
                {link.label}
                <ArrowRight className="h-3.5 w-3.5 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
