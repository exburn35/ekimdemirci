import Link from "next/link";
import Logo from "./Logo";
import NavScrollWrapper from "./navigation/NavScrollWrapper";
import NavDropdown from "./navigation/NavDropdown";
import MobileAccordion from "./navigation/MobileAccordion";

const servicesList = [
  { 
    name: "SEO Danışmanlığı", 
    href: "/seo-danismanligi", 
    desc: "Organik görünürlük ve sıralama artışı" 
  },
  { 
    name: "GEO Danışmanlığı", 
    href: "/geo-danismanligi", 
    desc: "ChatGPT, Gemini ve AI yanıt optimizasyonu" 
  },
  { 
    name: "Yapay Zeka SEO", 
    href: "/seo-hizmetleri/yapay-zeka-seo", 
    desc: "Platform bazlı ChatGPT, Perplexity ve AI Overview stratejileri" 
  },
  { 
    name: "Teknik SEO", 
    href: "/seo-hizmetleri/teknik-seo", 
    desc: "Core Web Vitals, tarama ve indeksleme" 
  },
  { 
    name: "Site İçi SEO", 
    href: "/seo-hizmetleri/sayfa-ici-seo", 
    desc: "Semantik içerik ve sayfa optimizasyonu" 
  },
  { 
    name: "Site Dışı SEO", 
    href: "/seo-hizmetleri/sayfa-disi-seo", 
    desc: "Otorite, backlink ve dijital PR" 
  },
  { 
    name: "Sektörel SEO", 
    href: "/sektorel-seo-hizmetleri", 
    desc: "E-ticaret, B2B, klinik ve yerel çözümler" 
  },
];

const sectorsList = [
  { name: "Tüm Sektörler", href: "/sektorel-seo-hizmetleri", desc: "Sektöre özel SEO ve GEO yaklaşımım" },
  { name: "E-ticaret SEO", href: "/sektorel-seo-hizmetleri/e-ticaret-seo", desc: "Kategori, ürün ve pazaryeri görünürlüğü" },
  { name: "Sağlık ve Klinik SEO", href: "/sektorel-seo-hizmetleri/saglik-ve-klinik-seo", desc: "Güven odaklı sağlık içerikleri" },
  { name: "Diş Hekimleri için SEO", href: "/sektorel-seo-hizmetleri/dis-hekimleri-icin-seo-2", desc: "Tedavi aramalarında yerel görünürlük" },
  { name: "Doktorlar için SEO", href: "/sektorel-seo-hizmetleri/doktorlar-icin-seo-2", desc: "Hekim ve muayenehane görünürlüğü" },
  { name: "Hastaneler için SEO", href: "/sektorel-seo-hizmetleri/hastaneler-icin-seo-2", desc: "Çok branşlı kurumlar için yapı" },
  { name: "Güzellik Merkezleri için SEO", href: "/sektorel-seo-hizmetleri/guzellik-merkezleri-icin-seo-2", desc: "Hizmet ve şehir aramaları" },
  { name: "Avukatlar için SEO", href: "/sektorel-seo-hizmetleri/avukatlar-icin-seo-hizmeti", desc: "Hukuk bürolarına özel strateji" },
  { name: "Yerel İşletme SEO", href: "/sektorel-seo-hizmetleri/yerel-isletme-seo", desc: "Harita ve yakınımdaki aramalar" },
  { name: "Kurumsal ve B2B SEO", href: "/sektorel-seo-hizmetleri/kurumsal-b2b-seo", desc: "Uzun satış döngüsüne uygun içerik" },
];

const pageLinks = [
  { name: "Vaka Analizleri", href: "/basari-hikayeleri" },
  { name: "Fiyatlar", href: "/seo-danismanlik-fiyatlari" },
  { name: "SEO Ajansları", href: "/seo-ajanslari" },
  { name: "Blog", href: "/blog" },
  { name: "SEO Sözlüğü", href: "/seo-sozlugu" },
  { name: "Hakkımda", href: "/hakkimda" },
];

export default function Navigation() {
  const mobileDrawerContent = (
    <>
      <div className="max-h-[70vh] overflow-y-auto px-4 sm:px-6">
        <MobileAccordion id="mobile-services" label="Hizmetler">
          {servicesList.map((service) => (
            <Link key={service.name} href={service.href} className="block py-2.5 hover:text-ed-accent">
              <span className="ed-label block text-base text-ed-ink">{service.name}</span>
              <span className="block text-sm text-ed-muted">{service.desc}</span>
            </Link>
          ))}
        </MobileAccordion>

        <MobileAccordion id="mobile-sectors" label="Sektörler">
          {sectorsList.map((sector) => (
            <Link key={sector.href} href={sector.href} className="block py-2.5 hover:text-ed-accent">
              <span className="ed-label block text-base text-ed-ink">{sector.name}</span>
              <span className="block text-sm text-ed-muted">{sector.desc}</span>
            </Link>
          ))}
        </MobileAccordion>

        {pageLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="ed-label ed-hair block border-b py-4 text-lg text-ed-ink hover:text-ed-accent"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="px-4 py-4 sm:px-6">
        <Link href="/#analiz" className="ed-btn w-full">
          Ücretsiz analiz
        </Link>
      </div>
    </>
  );

  return (
    <NavScrollWrapper mobileDrawer={mobileDrawerContent}>
      <Link href="/" className="flex items-center" aria-label="Ekim Demirci ana sayfa">
        <Logo className="h-9 w-auto object-contain" textClassName="ed-display text-[1.6rem] text-ed-ink" />
      </Link>

      <div className="hidden items-center gap-5 lg:flex xl:gap-7">
        <NavDropdown id="services-mega-dropdown" label="Hizmetler" widthClass="w-80">
          {servicesList.map((service) => (
            <Link key={service.name} href={service.href} className="ed-hair group block border-b px-5 py-3 last:border-b-0 hover:bg-ed-paper-2">
              <span className="ed-label block text-base text-ed-ink group-hover:text-ed-accent">{service.name}</span>
              <span className="line-clamp-1 block text-sm text-ed-muted">{service.desc}</span>
            </Link>
          ))}
        </NavDropdown>

        <NavDropdown id="sectors-mega-dropdown" label="Sektörler" widthClass="w-[560px]">
          <div className="grid grid-cols-2">
            {sectorsList.map((sector) => (
              <Link key={sector.href} href={sector.href} className="ed-hair group block border-b px-5 py-3 hover:bg-ed-paper-2">
                <span className="ed-label block text-base text-ed-ink group-hover:text-ed-accent">{sector.name}</span>
                <span className="line-clamp-1 block text-sm text-ed-muted">{sector.desc}</span>
              </Link>
            ))}
          </div>
        </NavDropdown>

        {pageLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="ed-label whitespace-nowrap text-[15px] text-ed-ink-2 underline-offset-[6px] hover:text-ed-ink hover:underline"
          >
            {link.name}
          </Link>
        ))}

        <Link href="/#analiz" className="ed-btn !min-h-[40px] !px-4 text-[15px]">
          Ücretsiz analiz
        </Link>
      </div>
    </NavScrollWrapper>
  );
}
