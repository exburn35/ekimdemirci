interface SectionHeadingProps {
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
}

/** Editorial bölüm başlığı: üstte kalın mürekkep çizgisi, dar grotesk başlık, serif giriş metni. */
export default function SectionHeading({ title, intro, className = "" }: SectionHeadingProps) {
  return (
    <div className={`ed-rule-heavy pt-5 ${className}`}>
      <h2 className="ed-display text-[2.5rem] text-ed-ink sm:text-[3.25rem] lg:text-[4rem]">{title}</h2>
      {intro ? <p className="mt-5 text-xl leading-relaxed text-ed-ink-2">{intro}</p> : null}
    </div>
  );
}
