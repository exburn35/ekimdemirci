import Image from "next/image";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { brands, logoSize } from "@/lib/brands";

const stats = [
  { value: "+%250", label: "Organik trafik artışı" },
  { value: "İlk 3", label: "Ortalama sıra hedefi" },
  { value: "+%180", label: "Yatırım getirisi iyileşmesi" },
];

const sectors = ["moda ve giyim", "ev ve yaşam", "sağlık", "finans", "eğitim"];

export default function HomeProofBand() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ed-rule-heavy grid grid-cols-1 gap-10 pt-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="ed-display text-[2rem] text-ed-ink sm:text-[2.5rem]">
              Büyük markaların arama sorunlarını yakından tanıyorum
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ed-ink-2">
              Deneyimimde {sectors.slice(0, -1).join(", ")} ve {sectors[sectors.length - 1]} sektörlerinden markalar var.
            </p>
          </div>
          <dl className="grid grid-cols-3 lg:col-span-5">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`ed-hair flex flex-col-reverse justify-end ${i > 0 ? "border-l pl-4 sm:pl-6" : ""}`}>
                <dt className="ed-label mt-1 text-sm leading-snug text-ed-muted">{stat.label}</dt>
                <dd className="ed-display text-[2.25rem] text-ed-ink sm:text-[2.75rem]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {SITE_CONFIG.proofNote ? <p className="mt-3 text-sm text-ed-muted">{SITE_CONFIG.proofNote}</p> : null}

        <ul className="ed-hair mt-10 grid grid-cols-2 border-l border-t md:grid-cols-7">
          {brands.map((brand) => {
            const { width, height } = logoSize(brand, 2600, 40);
            return (
              <li key={brand.file} className="ed-hair flex h-24 items-center justify-center border-b border-r px-5">
                <Image
                  src={`/markalar/${brand.file}`}
                  alt={brand.name}
                  width={width}
                  height={height}
                  style={{ width, height, maxWidth: "100%" }}
                  className="object-contain"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
