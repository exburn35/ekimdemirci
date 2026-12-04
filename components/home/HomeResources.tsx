import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { slugifyCategory } from "@/lib/blog";
import SectionHeading from "./SectionHeading";

const guides = [
  { title: "SEO Sözlüğü", text: "Canonical'dan E-E-A-T'ye, sık karşılaşılan terimlerin sade açıklamaları.", href: "/seo-sozlugu" },
  { title: "SEO Ajansları Rehberi", text: "Türkiye'deki ajansları karşılaştırırken nelere bakmanız gerektiği.", href: "/seo-ajanslari" },
  { title: "Sıkça Sorulan Sorular", text: "Süreç, süre, ölçüm ve sözleşme hakkında merak edilenler.", href: "/sikca-sorulan-sorular" },
];

export default function HomeResources({ posts }: { posts: BlogPost[] }) {
  const latest = posts.slice(0, 3);
  const categoryCounts = posts.reduce<Record<string, number>>((acc, post) => {
    if (post.category) acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <section id="kaynaklar" className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Önce kendiniz öğrenmek isterseniz"
          intro={`Bildiğim her şeyi bir danışmanlık paketinin arkasına saklamıyorum. Blogda ${posts.length} rehber, bir terim sözlüğü ve sektörü tanımanıza yardımcı olacak karşılaştırmalar var.`}
        />

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
          {latest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col">
              <div className="ed-photo relative aspect-[16/10] bg-ed-paper-2">
                {post.featuredImage ? (
                  <Image src={post.featuredImage} alt={post.title} fill sizes="(max-width: 1024px) 100vw, 400px" className="object-cover" />
                ) : null}
              </div>
              <p className="ed-label mt-4 text-sm text-ed-muted">
                {[post.category, post.readTime ? `${post.readTime} dk okuma` : null].filter(Boolean).join(", ")}
              </p>
              <h3 className="ed-display mt-1 line-clamp-3 text-[1.6rem] text-ed-ink transition-colors group-hover:text-ed-accent">
                {post.title}
              </h3>
              {post.excerpt ? <p className="mt-2 line-clamp-3 text-base leading-relaxed text-ed-ink-2">{post.excerpt}</p> : null}
            </Link>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="ed-display ed-rule-heavy pt-4 text-[1.75rem] text-ed-ink">Blog kategorileri</h3>
            <ul className="mt-2">
              {Object.entries(categoryCounts).map(([name, count]) => (
                <li key={name} className="ed-hair border-b">
                  <Link
                    href={`/kategori/${slugifyCategory(name)}`}
                    className="flex items-baseline justify-between gap-4 py-3 text-lg text-ed-ink hover:text-ed-accent"
                  >
                    {name}
                    <span className="ed-label text-sm text-ed-muted">{count} yazı</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog" className="ed-btn-line mt-6">
              Tüm yazılar
            </Link>
          </div>

          <div className="lg:col-span-7">
            <h3 className="ed-display ed-rule-heavy pt-4 text-[1.75rem] text-ed-ink">Rehberler</h3>
            <ul className="mt-2">
              {guides.map(({ title, text, href }) => (
                <li key={href} className="ed-hair border-b">
                  <Link href={href} className="group block py-4">
                    <span className="ed-label text-xl text-ed-ink group-hover:text-ed-accent">{title}</span>
                    <span className="mt-1 block text-base leading-relaxed text-ed-ink-2">{text}</span>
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
