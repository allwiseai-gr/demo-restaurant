"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "Σχετικά" },
  { href: "#menu", label: "Μενού" },
  { href: "#gallery", label: "Γκαλερί" },
  { href: "#booking", label: "Κράτηση" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 z-50 rounded-2xl transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF5ED]/95 backdrop-blur-md shadow-lg border border-[#D4C4A8]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#" className="flex flex-col leading-none cursor-pointer">
          <span
            className={`text-lg font-bold tracking-wide transition-colors duration-300 ${scrolled ? "text-[#2C1810]" : "text-white"}`}
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Οι Μερακλήδες
          </span>
          <span className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${scrolled ? "text-[#7A5C4A]" : "text-white/70"}`}>
            μεζεδοπωλεῖον · ταβέρνα
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-medium transition-colors duration-200 cursor-pointer hover:text-[#C2622A] ${scrolled ? "text-[#2C1810]" : "text-white"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#booking"
              className="bg-[#C2622A] text-[#FAF5ED] px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#A84E1E] transition-colors duration-200 cursor-pointer"
            >
              Κλείσε Τραπέζι
            </a>
          </li>
        </ul>

        <button
          className="md:hidden p-2 text-[#2C1810] cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#FAF5ED] border-t border-[#D4C4A8] px-6 py-4 rounded-b-2xl">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-[#2C1810] border-b border-[#EDE0CC] last:border-0 hover:text-[#C2622A] transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="block mt-4 text-center bg-[#C2622A] text-[#FAF5ED] px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#A84E1E] transition-colors duration-200"
          >
            Κλείσε Τραπέζι
          </a>
        </div>
      )}
    </header>
  );
}
