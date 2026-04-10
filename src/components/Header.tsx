"use client";

import Link from "next/link";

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
  return (
    <header className="absolute top-0 left-0 right-0 z-[1000] flex justify-between items-start px-[3.5vw] py-6 bg-transparent">
      <Link href="/" className="text-[20px] font-[450] text-[var(--color-dark)]">
        Hamed Rahmani
      </Link>
      <nav className="flex gap-[25px]">
        {navItems.map((item) => {
          const isExternal = item.href.startsWith("#");
          const LinkComponent = isExternal ? "a" : Link;

          return (
            <LinkComponent
              key={item.label}
              href={item.href}
              className="nav-link text-[17px] font-[450] uppercase tracking-[2.1px] text-[var(--color-dark)]"
            >
              <span className="nav-link-text">{item.label}</span>
              <span className="nav-link-clone">{item.label}</span>
            </LinkComponent>
          );
        })}
      </nav>
    </header>
  );
}
