import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";
import SectionHeading from "./SectionHeading";

// "yüzde 38.81" → "+%38,8"
function formatPercent(raw: string) {
  const n = parseFloat(raw.replace(/[^\d.]/g, ""));
  if (Number.isNaN(n)) return raw;
  return `+%${n.toLocaleString("tr-TR", { maximumFractionDigits: 1 })}`;
}

export default function HomeCaseStudies() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section id="vakalar" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Gerçek projelerden ölçülebilir sonuçlar"
          intro="Her vakada başlangıç noktasını, hangi adımı neden attığımı ve ortaya çıkan sonucu tıklama ve gösterim gibi somut metriklerle anlatıyorum. Müşteri adlarını gizlilik gereği paylaşmıyorum."
        />
        <Link href="/basari-hikayeleri" className="ed-btn-line mt-7">
          Tüm başarı hikâyeleri
        </Link>

        <div className="mt-12 grid grid-cols-1 gap-x-10 md:grid-cols-3">
          {featured.map((study) => (
            <Link key={study.slug} href={`/basari-hikayeleri/${study.slug}`} className="group ed-hair flex flex-col border-t py-6">
              <p className="ed-label text-sm text-ed-muted">
                {study.category}, {study.duration}
              </p>
              <h3 className="ed-display mt-2 text-[1.75rem] text-ed-ink transition-colors group-hover:text-ed-accent">
                {study.company}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ed-ink-2">{study.summary}</p>

              <dl className="ed-hair mt-6 grid grid-cols-2 border-t pt-4">
                <div className="flex flex-col">
                  <dt className="ed-label text-sm text-ed-muted">Tıklama</dt>
                  <dd className="ed-display text-[2.5rem] text-ed-ink">{formatPercent(study.clickIncrease)}</dd>
                </div>
                <div className="ed-hair flex flex-col border-l pl-5">
                  <dt className="ed-label text-sm text-ed-muted">Gösterim</dt>
                  <dd className="ed-display text-[2.5rem] text-ed-ink">{formatPercent(study.impressionIncrease)}</dd>
                </div>
              </dl>

              <span className="ed-label mt-auto pt-5 text-base text-ed-ink underline decoration-ed-rule-2 decoration-1 underline-offset-4 group-hover:text-ed-accent group-hover:decoration-current">
                Vakayı incele
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
