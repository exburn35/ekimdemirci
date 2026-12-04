"use client";

import { useState } from "react";

export default function HomeAuditForm() {
  const [formData, setFormData] = useState({
    website: "",
    email: "",
    target: "İkisi (SEO + GEO)",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      let cleanWebsite = formData.website.trim();
      if (cleanWebsite && !/^https?:\/\//i.test(cleanWebsite)) {
        cleanWebsite = `https://${cleanWebsite}`;
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Analiz Talebi",
          email: formData.email.trim(),
          website: cleanWebsite,
          message: `Analiz Hedefi: ${formData.target}`,
          formType: "audit",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Gönderim sırasında bir hata oluştu.");
      }

      setStatus("success");
      setFormData({ website: "", email: "", target: "İkisi (SEO + GEO)" });
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err?.message || "Talebiniz iletilirken bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const targets = [
    { value: "SEO", label: "Google sıralamaları" },
    { value: "GEO", label: "Yapay zeka görünürlüğü" },
    { value: "İkisi (SEO + GEO)", label: "İkisi birden" },
  ];

  return (
    <section id="analiz" className="scroll-mt-24 bg-ed-paper-2 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="ed-rule-heavy grid grid-cols-1 gap-12 pt-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="ed-display text-[2.5rem] text-ed-ink sm:text-[3.25rem] lg:text-[4rem]">
              Sitenizin bugün nerede durduğunu birlikte görelim.
            </h2>
            <p className="mt-5 text-xl leading-relaxed text-ed-ink-2">
              Adresinizi bırakın; sitenizin teknik sağlığına, içerik fırsatlarına ve yapay zeka asistanlarında markanızın
              nasıl anıldığına bakayım. Bulguları satış konuşması olmadan, açık bir dille iletirim.
            </p>
            <ul className="ed-hair mt-8 border-t">
              {["Teknik sağlık ve indeksleme kontrolü", "En hızlı kazanılabilecek içerik fırsatları", "ChatGPT, Gemini ve Perplexity'de marka durumu"].map((item) => (
                <li key={item} className="ed-hair border-b py-3 text-lg text-ed-ink">
                  {item}
                </li>
              ))}
            </ul>
            <p className="ed-label mt-6 text-base text-ed-muted">Ön analiz 48 saat içinde e-postanıza iletilir.</p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-6 bg-ed-paper p-6 sm:p-9">
              <div>
                <label htmlFor="audit-website" className="ed-label mb-2 block text-base text-ed-ink">
                  Web sitenizin adresi
                </label>
                <input
                  type="text"
                  id="audit-website"
                  name="website"
                  required
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="ornek.com"
                  className="ed-input"
                />
              </div>

              <div>
                <label htmlFor="audit-email" className="ed-label mb-2 block text-base text-ed-ink">
                  E-posta adresiniz
                </label>
                <input
                  type="email"
                  id="audit-email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="adiniz@sirketiniz.com"
                  className="ed-input"
                />
              </div>

              <fieldset>
                <legend className="ed-label mb-2 block text-base text-ed-ink">En çok neyi merak ediyorsunuz?</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {targets.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={formData.target === opt.value}
                      onClick={() => setFormData({ ...formData, target: opt.value })}
                      className={`ed-label min-h-[48px] border px-3 text-center text-[15px] transition-colors ${
                        formData.target === opt.value
                          ? "border-ed-ink bg-ed-ink text-ed-accent-ink"
                          : "border-ed-rule-2 bg-ed-paper text-ed-ink hover:border-ed-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              {status === "success" && (
                <p role="status" className="border-l-4 border-ed-accent bg-ed-paper-2 p-4 text-base text-ed-ink">
                  Talebiniz bana ulaştı. Ön analizinizi 48 saat içinde e-posta adresinize göndereceğim.
                </p>
              )}

              {status === "error" && (
                <p role="alert" className="border-l-4 border-red-700 bg-red-50 p-4 text-base text-red-800">
                  {errorMessage}
                </p>
              )}

              <button type="submit" disabled={isSubmitting} className="ed-btn w-full">
                {isSubmitting ? "Gönderiliyor..." : "Ücretsiz ön analizimi iste"}
              </button>
              <p className="text-sm text-ed-muted">
                Bilgileriniz yalnızca bu talep için kullanılır.{" "}
                <a href="/gizlilik-politikasi" className="ed-link">
                  Gizlilik politikası
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
