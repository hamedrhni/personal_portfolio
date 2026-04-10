"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "CV", href: "/cv" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Publications", href: "/publications" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`${
          mobileOpen ? "fixed" : "absolute"
        } md:absolute top-0 left-0 right-0 z-[1100] flex justify-between items-center px-[3.5vw] py-6 bg-transparent`}
      >
        <Link
          href="/"
          className="text-[18px] md:text-[20px] font-[450] text-[var(--color-dark)] relative z-[1100]"
          onClick={() => setMobileOpen(false)}
        >
          Hamed Rahmani
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-[25px]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="nav-link text-[17px] font-[450] uppercase tracking-[2.1px] text-[var(--color-dark)]"
            >
              <span className="nav-link-text">{item.label}</span>
              <span className="nav-link-clone">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden relative z-[1100] w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
        >
          <span
            className={`block h-[2px] w-7 bg-[var(--color-dark)] transition-transform duration-300 ${
              mobileOpen ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-7 bg-[var(--color-dark)] transition-transform duration-300 ${
              mobileOpen ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 z-[1050] bg-[var(--color-gray)] transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col justify-center items-center h-full gap-8 px-[3.5vw]">
          {navItems.map((item, i) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[36px] font-[450] uppercase tracking-[2px] text-[var(--color-dark)] transition-[opacity,transform] duration-500"
              style={{
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
                transitionDelay: mobileOpen ? `${i * 60}ms` : "0ms",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
