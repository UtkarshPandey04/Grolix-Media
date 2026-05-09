"use client";
import Link from "next/link";
import { ArrowRight, TrendingUp, Users, BarChart3, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { icon: TrendingUp, label: "Campaigns", value: "200+", color: "#3B82F6" },
  { icon: Users,      label: "Creators",  value: "8K+",  color: "#60A5FA" },
  { icon: BarChart3,  label: "Avg ROAS",  value: "9×",   color: "#93C5FD" },
  { icon: Zap,        label: "Retention", value: "97%",  color: "#3B82F6" },
];

const words = ["Results.", "Growth.", "Impact.", "Revenue."];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setWordIdx((i) => (i + 1) % words.length); setVisible(true); }, 320);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden pt-20 pb-16 px-5">
      {/* BG Grid */}
      <div className="absolute inset-0 bg-grid animate-grid-drift opacity-100 pointer-events-none" />

      {/* Blue radial glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.18)_0%,transparent_70%)] pointer-events-none" />

      {/* Blue glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-10 w-2 h-2 rounded-full bg-[#3B82F6] animate-float opacity-60" style={{ animationDelay: "0s" }} />
      <div className="absolute top-1/3 left-12 w-1.5 h-1.5 rounded-full bg-[#60A5FA] animate-float opacity-40" style={{ animationDelay: "1.2s" }} />
      <div className="absolute bottom-1/3 right-1/4 w-1 h-1 rounded-full bg-[#93C5FD] animate-float opacity-50" style={{ animationDelay: "2.4s" }} />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-[#3B82F6]/40 animate-float" style={{ animationDelay: "0.8s" }} />

      {/* Badge */}
      <div className="animate-fade-up relative z-10 mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/08 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
          <span className="text-xs font-medium text-[#60A5FA] tracking-wide">India&apos;s Premier Influencer Marketing Agency</span>
        </div>
      </div>

      {/* Headline */}
      <h1 className="animate-fade-up delay-100 relative z-10 font-heading font-extrabold text-[clamp(38px,6.5vw,88px)] leading-[1.02] tracking-tight max-w-4xl text-white mb-4">
        Scale Your Brand With<br />
        Influencer Marketing That<br />
        Delivers{" "}
        <span
          className="gradient-text inline-block transition-all duration-300"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)" }}
        >
          {words[wordIdx]}
        </span>
      </h1>

      {/* Subtext */}
      <p className="animate-fade-up delay-200 relative z-10 text-[#9CA3AF] text-lg max-w-xl mx-auto leading-relaxed mb-10">
        We combine <span className="text-white font-medium">strategy</span>,{" "}
        <span className="text-white font-medium">creators</span>, and{" "}
        <span className="text-white font-medium">data</span> to drive real growth for ambitious brands.
      </p>

      {/* CTAs */}
      <div className="animate-fade-up delay-300 relative z-10 flex flex-wrap gap-4 justify-center mb-16">
        <Link href="/contact?book=true" className="btn-primary text-sm px-6 py-3 animate-pulse-blue">
          Get a Free Strategy Call <ArrowRight size={16} />
        </Link>
        <Link href="/services" className="btn-outline text-sm px-6 py-3">
          Explore Services
        </Link>
      </div>

      {/* Stats Row */}
      <div className="animate-fade-up delay-500 relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl w-full">
        {stats.map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="glass rounded-2xl p-5 flex flex-col items-center gap-2 card-hover border border-[#1A1A1A]"
          >
            <Icon size={20} color={color} />
            <div className="font-heading font-bold text-2xl text-white">{value}</div>
            <div className="text-xs text-[#6B7280] uppercase tracking-wider">{label}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="animate-fade-up delay-800 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B7280]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#3B82F6] to-transparent" />
      </div>
    </section>
  );
}
