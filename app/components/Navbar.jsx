"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems
      .map((item) => item.href.replace("#", ""))
      .filter((id) => document.getElementById(id));

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + 140;
      let currentSection = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;

        if (scrollPosition >= section.offsetTop) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex min-h-[78px] w-full max-w-[1365px] items-center justify-between px-5 sm:min-h-[86px] sm:px-8 lg:min-h-[90px] lg:px-14">
        <a href="#home" className="shrink-0 leading-none">
          <div className="text-[20px] font-bold tracking-[-0.03em] text-[#1e63e9] sm:text-[22px]">
            accredian
          </div>
          <div className="mt-[-1px] pl-[2px] text-[10px] font-medium tracking-[0.16em] text-neutral-500">
            credentials that matter
          </div>
        </a>

        <div className="hidden items-center gap-6 text-[15px] font-medium text-neutral-900 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative inline-flex pb-1 transition-colors ${
                activeSection === item.href.replace("#", "")
                  ? "font-semibold text-[#1e63e9]"
                  : "hover:text-[#1e63e9]"
              }`}
            >
              {item.label}
              {activeSection === item.href.replace("#", "") ? (
                <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#1e63e9]" />
              ) : null}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition hover:border-[#1e63e9] hover:text-[#1e63e9] xl:hidden"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMenuOpen ? (
        <div className="xl:hidden">
          <button
            type="button"
            aria-label="Close mobile menu overlay"
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[1px]"
          />

          <div className="fixed right-4 top-[96px] z-50 w-[min(280px,calc(100vw-2rem))] rounded-[24px] border border-neutral-200 bg-white px-5 pb-5 pt-4 shadow-[0_18px_50px_rgba(15,23,42,0.16)] sm:right-6 sm:top-[104px]">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                aria-label="Close mobile menu"
                onClick={closeMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition hover:bg-neutral-100 hover:text-[#1e63e9]"
              >
                <X size={30} strokeWidth={2.2} />
              </button>
            </div>

            <div className="flex flex-col gap-1 text-[15px] font-medium text-neutral-900">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className={`rounded-2xl px-3 py-3 transition ${
                    activeSection === item.href.replace("#", "")
                      ? "font-semibold text-[#1e63e9] underline underline-offset-4"
                      : "hover:bg-neutral-50 hover:text-[#1e63e9]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
