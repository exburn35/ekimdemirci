import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";
import { socialChannels } from "@/lib/social";
import { SITE_CONFIG } from "@/lib/siteConfig";

const quickLinks = [
  { name: "Anasayfa", href: "/" },
  { name: "Hakkımda", href: "/hakkimda" },
  { name: "Blog", href: "/blog" },
  { name: "İletişim", href: "/iletisim" },
];

const socialLinks = socialChannels;

const services = [
  { name: "GEO Danışmanlığı", href: "/geo-danismanligi" },
  { name: "SEO Danışmanlığı", href: "/seo-danismanligi" },
  { name: "Yapay Zeka SEO", href: "/seo-hizmetleri/yapay-zeka-seo" },
  { name: "Teknik SEO", href: "/seo-hizmetleri/teknik-seo" },
  { name: "Site İçi SEO", href: "/seo-hizmetleri/sayfa-ici-seo" },
  { name: "Site Dışı SEO", href: "/seo-hizmetleri/sayfa-disi-seo" },
];

const resources = [
  { name: "Vaka Analizleri", href: "/basari-hikayeleri" },
  { name: "SEO Araçları", href: "/tools" },
  { name: "Sıkça Sorulan Sorular", href: "/sikca-sorulan-sorular" },
  { name: "Sözlük", href: "/seo-sozlugu" },
  { name: "SEO Ajansları", href: "/seo-ajanslari" },
];

const legal = [
  { name: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
  { name: "Kullanım Şartları", href: "/kullanim-kosullari" },
  { name: "Çerez Politikası", href: "/cerez-politikasi" },
];

const columns = [
  { title: "Sayfalar", links: quickLinks },
  { title: "Hizmetler", links: services },
  { title: "Kaynaklar", links: resources },
];

export default function Footer() {
  return (
    <footer className="bg-ed-paper pb-10 pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ed-rule-heavy grid grid-cols-1 gap-10 pt-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block" aria-label="Ekim Demirci ana sayfa">
              <Logo className="h-10 w-auto" textClassName="ed-display text-[1.75rem] text-ed-ink" />
            </Link>
            <p className="mt-5 text-base leading-relaxed text-ed-ink-2">
              Veri odaklı SEO stratejileriyle dijital varlığınızı büyütüyor, sürdürülebilir organik trafik ve artan
              dönüşüm oranları sağlıyorum.
            </p>
            <ul className="mt-6 flex gap-2">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-12 w-12 items-center justify-center border border-ed-rule-2 transition-colors hover:border-ed-ink hover:bg-ed-paper-2"
                  >
                    <Image src={social.logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="ed-label text-base text-ed-muted">{col.title}</h3>
              <ul className="mt-3">
                {col.links.map((link) => (
                  <li key={link.href} className="ed-hair border-b">
                    <Link href={link.href} className="block py-2 text-base text-ed-ink hover:text-ed-accent">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h3 className="ed-label text-base text-ed-muted">İletişim</h3>
            <ul className="mt-3">
              <li className="ed-hair border-b">
                <a href={`mailto:${SITE_CONFIG.email}`} className="block break-all py-2 text-base text-ed-ink hover:text-ed-accent">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="ed-hair border-b py-2 text-base text-ed-ink-2">{SITE_CONFIG.address}</li>
            </ul>
            <Link href="/iletisim" className="ed-btn-line mt-5">
              Bana yazın
            </Link>
          </div>
        </div>

        <div className="ed-hair mt-14 flex flex-col gap-4 border-t pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-ed-muted">© {new Date().getFullYear()} Ekim Demirci. Tüm hakları saklıdır.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="ed-link text-sm text-ed-muted">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
