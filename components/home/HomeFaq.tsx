import Link from "next/link";
import SectionHeading from "./SectionHeading";

const faqs = [
  {
    q: "Bir SEO danışmanı tam olarak ne yapar?",
    a: "Sitenizin arama motorlarında neden olması gerektiği yerde olmadığını tespit eder ve bunu düzeltecek planı kurar. Benim işim; teknik hataları bulmak, içeriklerin hangi aramalara cevap vermesi gerektiğini belirlemek, markanızın dış dünyadaki otoritesini güçlendirmek ve tüm bunların etkisini ölçmek. Uygulamayı ister doğrudan ben yaparım, ister ekibinize net talimatlarla aktarırım.",
  },
  {
    q: "GEO, SEO'nun yerini mi alıyor?",
    a: "Hayır, onu tamamlıyor. Yapay zeka asistanları cevap üretirken büyük ölçüde iyi taranan, net yapılandırılmış ve başka kaynaklarca doğrulanan sayfalardan yararlanıyor. Bu yüzden güçlü bir SEO temeli olmadan kalıcı bir GEO başarısı pek mümkün değil. Ben ikisini aynı stratejinin iki ayağı olarak planlıyorum.",
  },
  {
    q: "Sonuçları ne zaman görmeye başlarım?",
    a: "Teknik düzeltmelerin etkisi çoğu zaman ilk birkaç hafta içinde Search Console verilerine yansımaya başlar. Rekabetçi aramalarda kalıcı sıralama artışı ise genellikle üç ila altı ay sürer. Süre; sitenizin başlangıç durumuna, sektörünüze ve uygulama hızına bağlıdır. İlk görüşmede sizin için gerçekçi bir zaman çizelgesi çıkarırım.",
  },
  {
    q: "Birinci sıra ya da ChatGPT'de görünme garantisi veriyor musunuz?",
    a: "Vermiyorum, veren birine de temkinli yaklaşmanızı öneririm. Ne Google'ın ne de yapay zeka şirketlerinin algoritmaları dışarıdan kontrol edilebilir. Garanti edebileceğim şey; doğru yöntemle, şeffaf biçimde çalışmak ve her ay neyin değiştiğini verilerle göstermek.",
  },
  {
    q: "Yapay zeka görünürlüğünü nasıl ölçüyorsunuz?",
    a: "Sektörünüzde müşterilerinizin sorabileceği soruları belirleyip ChatGPT, Gemini, Perplexity ve Google AI Overviews'ta düzenli olarak test ediyorum. Markanızın ne sıklıkla anıldığını, hangi bağlamda geçtiğini ve hangi kaynakların gösterildiğini kayıt altına alıp aydan aya karşılaştırıyorum.",
  },
  {
    q: "Hangi sektörlerle çalışıyorsunuz?",
    a: "E-ticaret, sağlık ve klinikler, hukuk büroları, güzellik merkezleri, yerel işletmeler ve B2B şirketler için sektöre özel hizmet sunuyorum. Her sektörün arama davranışı farklı olduğu için yol haritasını da sektöre göre ayrı hazırlıyorum.",
  },
  {
    q: "Çalışma süresi ve sözleşme nasıl işliyor?",
    a: "Sözleşme yapmıyorum ve minimum çalışma süresi yok. Fiyatlar da süreye göre değişmiyor: üç ay çalışsak da bir yıl çalışsak da aylık ücret aynı. Her ay ne yaptığımı ve neyin değiştiğini raporluyorum; devam edip etmemek tamamen sizin kararınız.",
  },
  {
    q: "Ücretsiz ön analizde neler var?",
    a: "Sitenizin genel teknik sağlığına, öne çıkan içerik fırsatlarına ve yapay zeka asistanlarında markanızın bugünkü durumuna kısa bir bakış. Size en önemli birkaç bulguyu ve önerdiğim ilk adımları iletirim. Sonrasında çalışıp çalışmamak tamamen sizin kararınız.",
  },
];

export default function HomeFaq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="sss" className="py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Aklınızdaki soruların kısa cevapları"
          intro="Burada cevabını bulamadığınız bir soru varsa doğrudan bana yazabilirsiniz; en kısa sürede kendim dönüş yapıyorum."
        />
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base">
          <Link href="/sikca-sorulan-sorular" className="ed-link ed-label text-ed-ink">
            Tüm sorular
          </Link>
          <Link href="/iletisim" className="ed-link ed-label text-ed-ink">
            Bana yazın
          </Link>
        </p>

        <div className="mt-10">
          {faqs.map((faq, i) => (
            <details key={faq.q} className="group ed-hair border-t py-5 last:border-b" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="ed-display text-[1.5rem] text-ed-ink md:text-[1.75rem]">{faq.q}</h3>
                <span aria-hidden="true" className="ed-display mt-0.5 text-[1.75rem] leading-none text-ed-ink transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-10 text-lg leading-relaxed text-ed-ink-2">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
