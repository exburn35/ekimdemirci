"use client";

import { useState, useRef, useEffect } from "react";

interface NavDropdownProps {
  id: string;
  label: string;
  widthClass?: string;
  children: React.ReactNode;
}

export default function NavDropdown({
  id,
  label,
  widthClass = "w-56",
  children,
}: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEscaped, setIsEscaped] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsEscaped(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard accessibility: Escape closes dropdown and returns focus to trigger
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      setIsEscaped(true);
      buttonRef.current?.focus();
    }
  };

  // When focus leaves the entire dropdown container, reset states
  const handleBlur = (event: React.FocusEvent) => {
    if (!containerRef.current?.contains(event.relatedTarget as Node)) {
      setIsOpen(false);
      setIsEscaped(false);
    }
  };

  const handleMouseEnter = () => {
    setIsEscaped(false);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  const handleClick = () => {
    setIsEscaped(false);
    setIsOpen((prev) => !prev);
  };

  // Close dropdown when any child link is clicked
  const handleDropdownClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) {
      setIsOpen(false);
      setIsEscaped(false);
    }
  };

  const isVisible = !isEscaped && isOpen;

  return (
    <div
      ref={containerRef}
      className="relative group [nav-dropdown]"
      data-open={isVisible ? "true" : "false"}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        id={`${id}-trigger`}
        aria-expanded={isVisible}
        aria-controls={id}
        aria-haspopup="true"
        onClick={handleClick}
        className="ed-label flex items-center gap-1.5 whitespace-nowrap text-[15px] text-ed-ink-2 hover:text-ed-ink focus-visible:text-ed-ink"
      >
        {label}
        <span aria-hidden="true" className={`text-lg leading-none transition-transform ${isVisible ? "rotate-45" : ""}`}>
          +
        </span>
      </button>

      {/* Panel her zaman DOM'da; CSS sınıflarıyla gösterilir */}
      <div
        id={id}
        role="region"
        aria-labelledby={`${id}-trigger`}
        onClick={handleDropdownClick}
        className={`absolute left-0 top-full z-50 mt-[17px] ${widthClass} border border-ed-ink border-t-4 bg-ed-paper
          before:absolute before:-top-5 before:left-0 before:h-5 before:w-full before:content-['']
          ${
            isEscaped
              ? "invisible pointer-events-none"
              : isVisible
              ? "visible pointer-events-auto"
              : "invisible pointer-events-none group-focus-within:visible group-focus-within:pointer-events-auto group-hover:visible group-hover:pointer-events-auto"
          }
        `}
      >
        {children}
      </div>
    </div>
  );
}
