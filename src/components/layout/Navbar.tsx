"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin", isAdmin: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-400",
          scrolled
            ? "bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-[#1A1A1A] shadow-lg shadow-black/40"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-1 ring-[#3B82F6]/20 group-hover:ring-[#3B82F6]/50 transition-all">
              <Image src="/logo.jpeg" alt="Grolix Media" fill sizes="40px" className="object-cover" />
            </div>
            <div>
              <div className="font-heading font-bold text-white text-lg leading-none">Grolix</div>
              <div className="font-heading text-[#3B82F6] text-xs font-semibold tracking-[0.18em] uppercase leading-none mt-0.5">Media</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                {l.isAdmin ? (
                  <Link
                    href={l.href}
                    className="text-sm font-medium text-[#3B82F6] hover:text-[#60A5FA] transition-colors duration-200 relative group"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#3B82F6] group-hover:w-full transition-all duration-300" />
                  </Link>
                ) : (
                  <Link
                    href={l.href}
                    className="text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors duration-200 relative group"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#3B82F6] group-hover:w-full transition-all duration-300" />
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/contact" className="btn-outline text-sm py-2.5 px-5">
              Get In Touch
            </Link>
            <Link href="/contact?book=true" className="btn-primary text-sm py-2.5 px-5">
              Book a Call
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-[#1A1A1A] transition-colors"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-[200] transition-all duration-300",
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 w-72 bg-[#111111] border-l border-[#1A1A1A] p-6 flex flex-col gap-6 transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-heading font-bold text-lg">Grolix Media</span>
            <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-[#1A1A1A]">
              <X size={20} />
            </button>
          </div>
          <nav className="flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "py-3 px-4 rounded-lg transition-all font-medium",
                  l.isAdmin
                    ? "text-[#3B82F6] hover:text-[#60A5FA] hover:bg-[#1A2A3A]"
                    : "text-[#9CA3AF] hover:text-white hover:bg-[#1A1A1A]"
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-outline w-full text-sm text-center">Get In Touch</Link>
            <Link href="/contact?book=true" onClick={() => setMobileOpen(false)} className="btn-primary w-full text-sm text-center">Book a Call</Link>
          </div>
        </div>
      </div>
    </>
  );
}
