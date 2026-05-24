"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [onLightBg, setOnLightBg] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setOnLightBg(window.scrollY < window.innerHeight - 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Box Set", href: "#reserve" },
    { name: "Evolução", href: "#evolution" },
    { name: "Conteúdo do Box", href: "#inside" },
    { name: "Momentos", href: "#moments" },
    { name: "Reservar", href: "#reserve" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "py-4 bg-spider-black/85 backdrop-blur-md border-b border-spider-red/20 shadow-[0_4px_30px_rgba(217,37,39,0.05)]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleScrollTo(e, "#home")}
          className="group flex items-center gap-3 select-none"
        >
          {/* Logo Icon SVG: Stylized spider web block */}
          <svg
            className="w-7 h-7 text-spider-red transition-transform duration-500 group-hover:rotate-180"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 5 L55 35 L85 25 L65 45 L95 50 L65 55 L85 75 L55 65 L50 95 L45 65 L15 75 L35 55 L5 50 L35 45 L15 25 L45 35 Z" />
            <circle cx="50" cy="50" r="10" className={onLightBg && !scrolled ? "fill-black" : "fill-white"} />
          </svg>
          <span className={`font-montserrat font-black text-xl md:text-2xl uppercase tracking-tighter transition-colors duration-300 ${
            onLightBg && !scrolled ? "text-zinc-950" : "text-spider-white"
          } group-hover:text-spider-red`}>
            The Amazing <span className="text-spider-red">Collection</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex flex-1 items-center justify-between max-w-2xl px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className={`font-montserrat font-semibold text-xs uppercase tracking-wider transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-spider-red after:transition-all after:duration-300 hover:after:w-full ${
                onLightBg && !scrolled ? "text-black/85 hover:text-spider-red" : "text-spider-gray hover:text-spider-red"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="#reserve"
            onClick={(e) => handleScrollTo(e, "#reserve")}
            className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-montserrat font-bold text-xs uppercase tracking-widest text-white bg-spider-red border border-spider-red rounded-sm transition-all duration-300 hover:bg-spider-red/80 hover:shadow-[0_0_20px_rgba(217,37,39,0.4)] active:scale-95"
          >
            Explorar Coleção
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden transition-colors duration-300 ${
            onLightBg && !scrolled ? "text-black hover:text-spider-red" : "text-spider-white hover:text-spider-red"
          }`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-[68px] left-0 w-full h-[calc(100vh-68px)] bg-spider-black/95 backdrop-blur-xl border-t border-spider-red/10 transition-transform duration-500 ease-in-out z-40 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6 pb-20">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="font-montserrat font-bold text-2xl uppercase tracking-widest text-spider-white hover:text-spider-red transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reserve"
            onClick={(e) => handleScrollTo(e, "#reserve")}
            className="mt-4 px-8 py-3.5 bg-spider-red text-white font-montserrat font-bold text-sm uppercase tracking-widest border border-spider-red rounded-sm hover:bg-spider-red/80 w-full text-center shadow-[0_0_15px_rgba(217,37,39,0.3)]"
          >
            Explorar Coleção
          </a>
        </div>
      </div>
    </header>
  );
}
