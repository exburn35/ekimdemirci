import Link from "next/link";
import SectionHeading from "./SectionHeading";

const factors = [
  { title: "Sitenin büyüklüğü", text: "On sayfalık bir kurumsal site ile binlerce ürünlü bir mağazanın denetimi ve bakımı aynı emeği gerektirmez." },
  { title: "Rekabet yoğunluğu", text: "Hedeflediğiniz aramalarda kimlerle yarıştığınız, ne kadar içerik ve otorite çalışması gerektiğini belirler." },
  { title: "Teknik başlangıç durumu", text: "Altyapısı sağlam bir siteyle yıllardır biriken hataları olan bir site farklı bir ilk dönem ister." },
  { title: "Kapsam: SEO, GEO ya da ikisi", text: "Sadece arama sonuçlarını mı hedefliyorsunuz, yoksa yapay zeka görünürlüğünü de mi? Kapsam bütçeyi doğrudan etkiler." },
];

export default function HomePricingFactors() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="SEO danışmanlığının fiyatını ne belirler?"
          intro="Tek bir fiyat listesi herkese uymaz; ama belirsizlik de kimseye iyi gelmez. Bu yüzden paketlerimi ve neleri kapsadığını açıkça yayımlıyorum."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="bg-ed-paper-2 p-6 md:p-8 lg:col-span-4 lg:self-start">
            <p className="ed-label text-base text-ed-muted">Aylık danışmanlık paketleri</p>
            <p className="ed-display mt-2 text-[3rem] text-ed-ink">₺20.000</p>
            <p className="text-base text-ed-ink-2">Aylık ücretler bu tutardan başlıyor.</p>
            <p className="mt-4 text-base leading-relaxed text-ed-ink-2">
              Kesin teklifi ön analizden sonra, sitenizin ihtiyacına göre hazırlıyorum.
            </p>
            <Link href="/seo-danismanlik-fiyatlari" className="ed-btn mt-6">
              Paketleri inceleyin
            </Link>
          </div>

          <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {factors.map(({ title, text }) => (
              <div key={title} className="ed-hair border-t py-5">
                <dt className="ed-display text-[1.6rem] text-ed-ink">{title}</dt>
                <dd className="mt-2 text-base leading-relaxed text-ed-ink-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
