import Link from "next/link";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Teknik SEO",
    href: "/seo-hizmetleri/teknik-seo",
    lead: "Arama motorlarının sitenizi zahmetsizce tarayıp anlayabilmesi için altyapıyı düzeltiyorum.",
    items: ["Tarama ve indeksleme hataları", "Core Web Vitals ve hız", "Yapılandırılmış veri (Schema)"],
  },
  {
    title: "Site içi SEO",
    href: "/seo-hizmetleri/sayfa-ici-seo",
    lead: "Her sayfanın tek bir arama niyetine net cevap verdiği bir içerik mimarisi kuruyorum.",
    items: ["Anahtar kelime ve niyet haritası", "Başlık, meta ve iç bağlantı düzeni", "İçerik boşluğu analizi"],
  },
  {
    title: "Site dışı SEO",
    href: "/seo-hizmetleri/sayfa-disi-seo",
    lead: "Markanızın internetin geri kalanında nasıl anıldığını, güven inşa eden bağlantılarla şekillendiriyorum.",
    items: ["Bağlantı profili denetimi", "Dijital PR ve marka anılmaları", "Zararlı bağlantı temizliği"],
  },
  {
    title: "GEO danışmanlığı",
    href: "/geo-danismanligi",
    lead: "Yapay zeka asistanları sizinle ilgili bir soru aldığında doğru ve olumlu bir cevap üretsin diye çalışıyorum.",
    items: ["Yapay zeka görünürlük ölçümü", "Varlık (entity) ve bilgi tutarlılığı", "Alıntılanabilir içerik formatı"],
  },
  {
    title: "Yapay zeka destekli SEO",
    href: "/seo-hizmetleri/yapay-zeka-seo",
    lead: "Veri analizini ve tekrarlayan işleri yapay zekayla hızlandırıp zamanı stratejiye ayırıyorum.",
    items: ["Ölçekli içerik ve niyet analizi", "Otomatik raporlama akışları", "Rakip ve SERP takibi"],
  },
  {
    title: "SEO uyumlu içerik",
    href: "/icerik-yazimi",
    lead: "Hem okura hem algoritmaya hitap eden, uzmanlık sinyali taşıyan içerikler planlıyor ve yazıyorum.",
    items: ["Blog ve rehber içerikler", "Hizmet ve kategori sayfaları", "Mevcut içeriklerin güncellenmesi"],
  },
];

const sectors = [
  { label: "E-ticaret", href: "/sektorel-seo-hizmetleri/e-ticaret-seo" },
  { label: "Sağlık ve klinik", href: "/sektorel-seo-hizmetleri/saglik-ve-klinik-seo" },
  { label: "Diş hekimleri", href: "/sektorel-seo-hizmetleri/dis-hekimleri-icin-seo-2" },
  { label: "Doktorlar", href: "/sektorel-seo-hizmetleri/doktorlar-icin-seo-2" },
  { label: "Hastaneler", href: "/sektorel-seo-hizmetleri/hastaneler-icin-seo-2" },
  { label: "Güzellik merkezleri", href: "/sektorel-seo-hizmetleri/guzellik-merkezleri-icin-seo-2" },
  { label: "Avukatlar", href: "/sektorel-seo-hizmetleri/avukatlar-icin-seo-hizmeti" },
  { label: "Yerel işletmeler", href: "/sektorel-seo-hizmetleri/yerel-isletme-seo" },
  { label: "Kurumsal ve B2B", href: "/sektorel-seo-hizmetleri/kurumsal-b2b-seo" },
];

export default function HomeServices() {
  return (
    <section id="hizmetler" className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Görünürlüğün her katmanı için ayrı bir uzmanlık"
          intro="Her projeye aynı paketi uygulamıyorum. Önce sitenizin hangi katmanda tıkandığını buluyor, ardından sadece gerçekten ihtiyaç duyduğunuz çalışmaları planlıyorum."
        />
        <Link href="/seo-danismanligi" className="ed-btn-line mt-7">
          Tüm SEO hizmetleri
        </Link>

        <ol className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, href, lead, items }, i) => (
            <li key={href} className="ed-hair border-t">
              <Link href={href} className="group flex h-full flex-col py-6">
                <span className="ed-label text-sm text-ed-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="ed-display mt-2 text-[1.75rem] text-ed-ink transition-colors group-hover:text-ed-accent">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ed-ink-2">{lead}</p>
                <ul className="mt-4 space-y-1.5 text-base text-ed-ink-2">
                  {items.map((item) => (
                    <li key={item} className="ed-hair border-l-2 pl-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="ed-label mt-auto pt-5 text-base text-ed-ink underline decoration-ed-rule-2 decoration-1 underline-offset-4 group-hover:text-ed-accent group-hover:decoration-current">
                  Detayları gör
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10 bg-ed-paper-2 p-6 md:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="ed-display text-[1.75rem] text-ed-ink">Sektörünüze göre çalışıyorum</h3>
              <p className="mt-2 text-base leading-relaxed text-ed-ink-2">
                Bir diş kliniğiyle bir e-ticaret sitesinin arama davranışı aynı değil. Sektörünüzün kurallarına,
                rekabetine ve müşteri sorularına göre ayrı bir yol haritası çıkarıyorum.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
              {sectors.map((sector) => (
                <li key={sector.href} className="ed-hair border-b border-ed-rule-2/50">
                  <Link href={sector.href} className="ed-label block py-3 text-base text-ed-ink hover:text-ed-accent">
                    {sector.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
