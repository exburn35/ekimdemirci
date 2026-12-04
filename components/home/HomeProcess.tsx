import SectionHeading from "./SectionHeading";

const steps = [
  {
    title: "Tanışma ve ön analiz",
    text: "Hedeflerinizi, müşterinizi ve şu ana kadar denediklerinizi dinliyorum. Sitenize hızlı bir göz atıp gerçekçi bir fırsat tablosu çıkarıyorum. Bu aşama ücretsiz ve sizi hiçbir şeye bağlamaz.",
  },
  {
    title: "Derin denetim",
    text: "Teknik altyapıyı, içerikleri, bağlantı profilini ve rakiplerinizi inceliyorum. Yapay zeka asistanlarının markanız hakkında bugün ne söylediğini de ölçüp başlangıç noktasını kayda geçiriyorum.",
  },
  {
    title: "Önceliklendirilmiş yol haritası",
    text: "Bulguları etkisine ve zahmetine göre sıralıyorum. Önce en az eforla en çok fark yaratacak işlere başlıyoruz; neyi neden yaptığımızı her adımda açıkça biliyorsunuz.",
  },
  {
    title: "Uygulama, ölçüm ve rapor",
    text: "Değişiklikleri ya doğrudan uyguluyorum ya da ekibinize uygulanabilir talimatlar halinde veriyorum. Her ay neyin işe yaradığını, neyin yaramadığını jargonsuz bir raporla paylaşıyorum.",
  },
];

export default function HomeProcess() {
  return (
    <section id="surec" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="İlk görüşmeden ilk rapora kadar ne oluyor?"
          intro="Sürecin her adımında neyle uğraştığımı ve neden uğraştığımı bilirsiniz. Sürpriz fatura, belirsiz iş kalemi ya da anlaşılmaz rapor yok."
        />

        <ol className="mt-12">
          {steps.map((step, i) => (
            <li key={step.title} className="ed-hair grid grid-cols-[3.5rem_1fr] gap-x-4 border-t py-6 md:grid-cols-[6rem_minmax(0,22rem)_minmax(0,1fr)] md:gap-x-8">
              <span className="ed-display text-[2.5rem] leading-none text-ed-ink md:text-[3.25rem]">{i + 1}</span>
              <h3 className="ed-display self-center text-[1.6rem] text-ed-ink md:self-start md:pt-1">{step.title}</h3>
              <p className="col-start-2 mt-2 text-base leading-relaxed text-ed-ink-2 md:col-start-3 md:mt-0 md:text-lg">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
