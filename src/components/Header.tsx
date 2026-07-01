"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Service Area", href: "#area" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-charcoal/95 backdrop-blur-sm border-b border-white/10"
          : "bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-20">
        <a href="#top" className="shrink-0">
          <Logo className="h-9 w-auto sm:h-10" light />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-stone-200 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:7048624941"
            className="flex items-center gap-2 text-sm font-semibold text-white hover:text-stone-light transition-colors"
          >
            <Phone className="size-4 text-brick-light" strokeWidth={2.5} />
            (704) 862-4941
          </a>
          <a
            href="#contact"
            className="rounded-sm bg-brick px-5 py-2.5 text-sm font-semibold tracking-wide text-white hover:bg-brick-light transition-colors"
          >
            Get a Free Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-charcoal border-t border-white/10 px-5 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-stone-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:7048624941"
            className="flex items-center gap-2 text-base font-semibold text-white pt-2 border-t border-white/10"
          >
            <Phone className="size-4 text-brick-light" strokeWidth={2.5} />
            (704) 862-4941
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-sm bg-brick px-5 py-3 text-center text-sm font-semibold tracking-wide text-white"
          >
            Get a Free Quote
          </a>
        </div>
      )}
    </header>
  );
}
