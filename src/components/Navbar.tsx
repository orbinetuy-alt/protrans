"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Somos", href: "#somos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Únite", href: "#unite" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar menú al hacer click en un link
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-navy ${
        scrolled ? "shadow-lg py-3" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.png"
            alt="Protrans Bolivia"
            width={160}
            height={48}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Links — escritorio */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.label === "Contacto" ? (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold tracking-widest uppercase px-5 py-2 rounded border-2 transition-all duration-200 border-accent text-accent hover:bg-accent hover:text-navy"
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold tracking-widest uppercase transition-colors duration-200 relative group text-white hover:text-accent"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-accent" />
              </Link>
            )
          )}
        </nav>

        {/* Hamburger — mobile */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menú"
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 cursor-pointer text-white"
        >
          <span
            className={`block h-0.5 w-6 transition-all duration-300 bg-current ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 transition-all duration-300 bg-current ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 transition-all duration-300 bg-current ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Menú mobile desplegable */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-navy`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className={`text-sm font-semibold tracking-widest uppercase transition-colors duration-200 ${
                link.label === "Contacto"
                  ? "text-accent"
                  : "text-white hover:text-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
