"use client";

import { useState } from "react";

interface MobileAccordionProps {
  id: string;
  label: string;
  children: React.ReactNode;
}

export default function MobileAccordion({ id, label, children }: MobileAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="ed-hair border-b">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((prev) => !prev)}
        className="ed-label flex w-full items-center justify-between py-4 text-left text-lg text-ed-ink"
      >
        {label}
        <span aria-hidden="true" className={`text-2xl leading-none transition-transform ${isOpen ? "rotate-45" : ""}`}>
          +
        </span>
      </button>

      {/* Panel her zaman DOM'da (tarayıcılar bağlantıları görsün), CSS ile açılıp kapanır */}
      <div
        id={id}
        role="region"
        data-open={isOpen ? "true" : "false"}
        className={`overflow-hidden ${isOpen ? "max-h-[48rem] visible pb-3" : "invisible max-h-0"}`}
      >
        <div className="ed-hair flex flex-col border-l-2 pl-4">{children}</div>
      </div>
    </div>
  );
}
