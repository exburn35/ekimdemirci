import Link from "next/link";
import SectionHeading from "./SectionHeading";

const rows = [
  { label: "Hedef", seo: "İlgili aramalarda üst sıralarda listelenmek", geo: "Yapay zeka cevabında anılmak ve kaynak gösterilmek" },
  { label: "Kullanıcı ne görür?", seo: "Mavi bağlantılardan oluşan bir sonuç listesi", geo: "Derlenmiş tek bir cevap ve birkaç kaynak" },
  { label: "Başarının ölçüsü", seo: "Gösterim, tıklama, sıralama, dönüşüm", geo: "Anılma sıklığı, alıntılanma, marka algısı" },
  { label: "Belirleyici sinyaller", seo: "Teknik sağlık, içerik kalitesi, bağlantılar", geo: "Varlık netliği, doğrulanabilir bilgi, dış kaynaklarda bahsedilme" },
  { label: "Nerede işe yarar?", seo: "Google ve Bing arama sonuçları", geo: "ChatGPT, Gemini, Perplexity, Google AI Overviews" },
];

export default function HomeSeoGeo() {
  return (
    <section id="seo-geo" className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="SEO ve GEO: aynı müşteriye ulaşan iki farklı yol"
          intro="İnsanlar bilgiye artık iki kapıdan ulaşıyor: arama sonuç sayfası ve yapay zeka asistanı. Birinde listede yer almanız, diğerinde cevabın içinde adınızın geçmesi gerekiyor. Danışmanlığımı bu iki kapıyı aynı anda açık tutacak şekilde kurguluyorum."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <article className="ed-hair border-t pt-5">
            <h3 className="ed-display text-[1.9rem] text-ed-ink">SEO nedir?</h3>
            <p className="mt-3 leading-relaxed text-ed-ink-2">
              Arama motoru optimizasyonu (SEO), bir web sitesinin Google gibi arama motorlarında, hedef kitlesinin
              yaptığı aramalarda üst sıralarda listelenmesi için yürütülen teknik, içerik ve otorite çalışmalarının
              bütünüdür. Amaç; doğru kişiyi, doğru anda, doğru sayfaya getirmektir.
            </p>
            <Link href="/blog/seo-nedir" className="ed-link ed-label mt-4 inline-block text-base text-ed-ink">
              SEO rehberini okuyun
            </Link>
          </article>

          <article className="ed-hair border-t pt-5">
            <h3 className="ed-display text-[1.9rem] text-ed-ink">GEO nedir?</h3>
            <p className="mt-3 leading-relaxed text-ed-ink-2">
              Üretken motor optimizasyonu (GEO, Generative Engine Optimization), bir markanın ChatGPT, Gemini,
              Perplexity ve Google AI Overviews gibi yapay zeka sistemlerinin ürettiği cevaplarda doğru bilgilerle
              anılması ve güvenilir kaynak olarak gösterilmesi için yapılan çalışmalardır.
            </p>
            <Link href="/blog/geo-nedir" className="ed-link ed-label mt-4 inline-block text-base text-ed-ink">
              GEO rehberini okuyun
            </Link>
          </article>
        </div>

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-base">
            <caption className="sr-only">SEO ve GEO karşılaştırması</caption>
            <thead className="ed-rule-heavy">
              <tr className="ed-label text-ed-muted">
                <th scope="col" className="w-1/5 py-3 pr-6 font-medium">Ölçüt</th>
                <th scope="col" className="py-3 pr-6 font-medium text-ed-ink">SEO</th>
                <th scope="col" className="py-3 font-medium text-ed-ink">GEO</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="ed-hair border-t">
                  <th scope="row" className="ed-label py-4 pr-6 align-top font-medium text-ed-ink">{row.label}</th>
                  <td className="py-4 pr-6 align-top text-ed-ink-2">{row.seo}</td>
                  <td className="py-4 align-top text-ed-ink-2">{row.geo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 bg-ed-paper-2 px-6 py-6 md:px-8">
          <p className="leading-relaxed text-ed-ink-2">
            <strong className="font-semibold text-ed-ink">İkisini neden birlikte ele alıyorum?</strong> Yapay zeka
            sistemleri cevap üretirken büyük ölçüde zaten iyi taranan, net yapılandırılmış ve başka kaynaklarca
            doğrulanan sayfalara yaslanıyor. Yani sağlam bir SEO temeli GEO&apos;nun ön koşulu; GEO ise bu temeli
            arama kutusunun ötesine taşıyor.
          </p>
        </div>
      </div>
    </section>
  );
}
