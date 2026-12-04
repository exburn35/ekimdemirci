"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

interface NavScrollWrapperProps {
  children: React.ReactNode;
  mobileDrawer: React.ReactNode;
}

export default function NavScrollWrapper({
  children,
  mobileDrawer,
}: NavScrollWrapperProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape key or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // Close mobile drawer when any link inside is clicked
  const handleMobileDrawerClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav ref={navRef} className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b bg-ed-paper transition-colors ${isScrolled ? "border-ed-ink" : "border-ed-rule"}`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {children}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center border border-ed-ink text-ed-ink lg:hidden"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu-drawer"
            aria-label="Menüyü aç/kapa"
          >
            {isMobileMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobil menü her zaman DOM'da (tarayıcılar için), CSS ile açılıp kapanır */}
      <div
        id="mobile-menu-drawer"
        role="region"
        aria-label="Mobil Navigasyon Menüsü"
        data-open={isMobileMenuOpen ? "true" : "false"}
        onClick={handleMobileDrawerClick}
        className={`flex flex-col border-b-4 border-ed-ink bg-ed-paper lg:hidden ${
          isMobileMenuOpen ? "visible max-h-[90vh]" : "invisible pointer-events-none max-h-0 overflow-hidden"
        }`}
      >
        {mobileDrawer}
      </div>
    </nav>
  );
}
