import Link from "next/link";
import SectionHeading from "./SectionHeading";

const comparison = [
  { label: "Muhatabınız", agency: "Bir hesap yöneticisi; bazen her ay farklı biri", me: "Projeyi baştan sona yürüten kişi: ben" },
  { label: "Stratejiyi kim kuruyor?", agency: "Kıdemli biri kurar, uygulamayı genellikle daha deneyimsiz ekip üyeleri yapar", me: "Stratejiyi kuran ile uygulamayı takip eden aynı kişi" },
  { label: "Karar hızı", agency: "Talepler sıraya girer, birkaç onay katmanından geçer", me: "Sorunu gördüğüm gün konuşur, aynı hafta harekete geçeriz" },
  { label: "Raporlama", agency: "Uzun, şablon raporlar", me: "Ne yaptım, ne değişti, sırada ne var: sade bir özet" },
  { label: "Bütçenin gittiği yer", agency: "Ofis, kadro ve satış maliyetleri de fiyata dahil", me: "Doğrudan işin kendisine" },
];

const notFor = [
  "Bir ayda birinci sıra garantisi arıyorsanız",
  "Yüzlerce bağlantıyı ucuza satın almak istiyorsanız",
  "Sitenize dokunulmadan sonuç bekliyorsanız",
];

export default function HomeWhyIndependent() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Ajansla çalışmak ile benimle çalışmak arasındaki fark"
          intro="Ajansların da doğru tercih olduğu durumlar var; özellikle aynı anda pek çok kanalı yönetmeniz gerekiyorsa. Ama hedefiniz arama ve yapay zeka görünürlüğüyse, tek bir uzmanın derinliği çoğu zaman daha hızlı sonuç getirir. Aşağıda iki çalışma modelini aynı başlıklar altında yan yana görebilirsiniz."
        />

        {/* Masaüstü: karşılaştırma tablosu */}
        <div className="mt-12 hidden md:block">
          <table className="w-full text-left text-base">
            <caption className="sr-only">Ajansla çalışmak ile benimle çalışmak karşılaştırması</caption>
            <thead className="ed-rule-heavy">
              <tr className="ed-label">
                <th scope="col" className="w-1/5 py-3 pr-6 font-medium text-ed-muted">Başlık</th>
                <th scope="col" className="w-2/5 py-3 pr-6 font-medium text-ed-muted">Tipik bir ajansla</th>
                <th scope="col" className="w-2/5 py-3 font-medium text-ed-ink">Benimle</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="ed-hair border-t">
                  <th scope="row" className="ed-label py-4 pr-6 align-top font-medium text-ed-ink">{row.label}</th>
                  <td className="py-4 pr-6 align-top text-ed-muted">{row.agency}</td>
                  <td className="py-4 align-top font-medium text-ed-ink">{row.me}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobil: başlık başına iki satır */}
        <dl className="ed-rule-heavy mt-10 md:hidden">
          {comparison.map((row) => (
            <div key={row.label} className="ed-hair border-b py-4">
              <dt className="ed-label text-base text-ed-ink">{row.label}</dt>
              <dd className="mt-2 text-base text-ed-muted">
                <span className="ed-label text-sm">Ajansla: </span>
                {row.agency}
              </dd>
              <dd className="mt-1 text-base font-medium text-ed-ink">
                <span className="ed-label text-sm font-medium">Benimle: </span>
                {row.me}
              </dd>
            </div>
          ))}
        </dl>

        <Link href="/hakkimda" className="ed-link ed-label mt-6 inline-block text-base text-ed-ink">
          Beni daha yakından tanıyın
        </Link>

        {/* Kimler için değil: sayfadaki tek mürekkep bandı */}
        <div className="mt-12 bg-ed-ink p-6 text-ed-accent-ink md:p-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <h3 className="ed-display text-[2rem] lg:col-span-4">Şu durumlarda doğru kişi ben değilim</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 lg:col-span-8">
              {notFor.map((item, i) => (
                <li
                  key={item}
                  className={`border-white/20 py-3 text-lg leading-relaxed sm:px-5 sm:py-0 ${
                    i > 0 ? "border-t sm:border-l sm:border-t-0" : "sm:pl-0"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
