import Image from "next/image";
import Link from "next/link";
import { socialChannels } from "@/lib/social";
import { SITE_CONFIG } from "@/lib/siteConfig";

const defaultBio =
  "Markaların hem Google'da hem de yapay zeka asistanlarının cevaplarında bulunabilir olması için çalışan bir SEO ve GEO danışmanıyım. Beş yılı aşkın süredir e-ticaretten sağlığa farklı sektörlerdeki sitelerin organik görünürlüğünü büyütüyorum. Teknik altyapıyı, içerik mimarisini ve marka otoritesini ayrı işler olarak değil, birbirini besleyen tek bir sistem olarak ele alıyorum.";

const facts = [
  { value: "5+ yıl", label: "SEO deneyimi" },
  { value: "9", label: "Sektöre özel yol haritası" },
  { value: "60+", label: "Yayımlanmış rehber" },
];

const tools = ["Google Search Console", "Google Analytics 4", "Ahrefs", "Semrush", "Screaming Frog"];

export default function HomeAboutPreview() {
  return (
    <section id="hakkimda" className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ed-rule-heavy grid grid-cols-1 gap-10 pt-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="ed-photo relative aspect-[4/5] bg-ed-paper-2">
              <Image
                src="/ekim.jpg"
                alt="Ekim Demirci"
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="ed-display text-[2.5rem] text-ed-ink sm:text-[3.25rem] lg:text-[4rem]">
              Merhaba, ben Ekim Demirci.
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-ed-ink-2">{SITE_CONFIG.bioText || defaultBio}</p>

            <dl className="ed-hair mt-8 grid grid-cols-3 border-y py-5">
              {facts.map((fact, i) => (
                <div key={fact.label} className={`ed-hair flex flex-col ${i > 0 ? "border-l pl-4 sm:pl-6" : ""}`}>
                  <dt className="ed-label order-2 text-sm text-ed-muted">{fact.label}</dt>
                  <dd className="ed-display order-1 text-[2.25rem] text-ed-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-base leading-relaxed text-ed-ink-2">
              <span className="ed-label text-ed-ink">Her gün kullandığım araçlar: </span>
              {tools.join(", ")}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/hakkimda" className="ed-btn">
                Hikâyemin tamamı
              </Link>
              <ul className="flex gap-2">
                {socialChannels.map(({ name, href, logo }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex h-12 w-12 items-center justify-center border border-ed-rule-2 transition-colors hover:border-ed-ink hover:bg-ed-paper-2"
                    >
                      <Image src={logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
