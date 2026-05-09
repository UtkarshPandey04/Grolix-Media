"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services",     href: "#services"     },
  { label: "Case Studies", href: "#case-studies"  },
  { label: "About",        href: "#about"         },
  { label: "Contact",      href: "#contact"       },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-[#1E1E1E] shadow-lg shadow-black/40"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden ring-1 ring-blue-500/30 group-hover:ring-blue-500/70 transition-all duration-300">
              <Image src="/logo.jpeg" alt="Grolix Media" fill sizes="40px" className="object-cover" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-white leading-none block">
                Grolix <span className="text-blue-gradient">Media</span>
              </span>
              <span className="text-[10px] text-[#6B7280] tracking-[0.18em] uppercase font-body">
                Influence · Data · Growth
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {links.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => handleNav(l.href)}
                  className="text-[#9CA3AF] hover:text-white text-sm tracking-wide animated-underline transition-colors duration-300 font-body cursor-pointer bg-transparent border-none"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleNav("#contact")}
              className="btn-glow relative px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg font-body tracking-wide transition-all duration-300 cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-1 cursor-pointer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-400 ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-lg" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-[#111111] border-l border-[#1E1E1E] flex flex-col pt-24 px-8 gap-6 transition-transform duration-400 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-left text-white text-lg font-heading font-semibold py-3 border-b border-[#1E1E1E] animated-underline cursor-pointer bg-transparent border-none"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#contact")}
            className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold font-body cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </div>
    </>
  );
}
