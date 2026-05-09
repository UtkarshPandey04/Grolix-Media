"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 8}s`,
  duration: `${5 + Math.random() * 7}s`,
  size: `${1 + Math.random() * 2}px`,
  dx: `${(Math.random() - 0.5) * 140}px`,
}));

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 20;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
      const orb = el.querySelector(".hero-orb") as HTMLElement;
      if (orb) orb.style.transform = `translate(${x}px, ${y}px)`;
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-24"
    >
      {/* Grid BG */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Blue glow orb */}
      <div
        className="hero-orb absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[650px] rounded-full transition-transform duration-700 ease-out"
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(59,130,246,0.22) 0%, rgba(59,130,246,0.05) 45%, transparent 70%)",
          filter: "blur(1px)",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-15%] w-[500px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-blue-500 opacity-0"
            style={{
              left: p.left,
              bottom: "-10px",
              width: p.size,
              height: p.size,
              animation: `particleFly ${p.duration} ${p.delay} ease-in-out infinite`,
              ["--dx" as string]: p.dx,
            }}
          />
        ))}
      </div>

      {/* Badge */}
      <div
        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/8 mb-8 backdrop-blur-sm"
        style={{ animation: "fadeUp 0.7s 0.3s ease both" }}
      >
        <span className="w-2 h-2 rounded-full bg-blue-500 pulse-glow" />
        <span className="text-xs text-blue-400 font-body tracking-widest uppercase font-medium">
          India&apos;s Premier Influencer Agency
        </span>
      </div>

      {/* Headline */}
      <h1
        className="font-heading font-bold text-white max-w-5xl leading-[1.02] tracking-tight mb-6"
        style={{
          fontSize: "clamp(42px, 7.5vw, 96px)",
          animation: "fadeUp 0.85s 0.5s ease both",
        }}
      >
        Scale Your Brand With{" "}
        <span className="text-blue-gradient">Influencer Marketing</span>{" "}
        That Delivers Results
      </h1>

      {/* Subtext */}
      <p
        className="font-body text-[#9CA3AF] text-lg max-w-2xl leading-relaxed mb-10"
        style={{ animation: "fadeUp 0.8s 0.75s ease both" }}
      >
        We combine strategy, creators, and data to drive real growth — turning influence into
        measurable ROI for ambitious brands.
      </p>

      {/* CTAs */}
      <div
        className="flex flex-wrap items-center justify-center gap-4 mb-16"
        style={{ animation: "fadeUp 0.8s 0.95s ease both" }}
      >
        <button
          onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          className="group flex items-center gap-2 px-7 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl font-body tracking-wide transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(59,130,246,0.5)] cursor-pointer"
        >
          Start Your Campaign
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
        <button
          onClick={() => document.querySelector("#case-studies")?.scrollIntoView({ behavior: "smooth" })}
          className="flex items-center gap-2 px-7 py-3.5 border border-[#2E2E2E] hover:border-blue-500/50 text-white text-sm font-medium rounded-xl font-body tracking-wide transition-all duration-300 hover:bg-white/4 cursor-pointer"
        >
          <Play size={14} className="text-blue-400" />
          View Case Studies
        </button>
      </div>

      {/* Stats mini-bar */}
      <div
        className="relative flex flex-wrap items-center justify-center gap-8 sm:gap-12 px-8 py-5 rounded-2xl border border-[#1E1E1E] bg-[#111111]/60 backdrop-blur-md"
        style={{ animation: "fadeUp 0.7s 1.2s ease both" }}
      >
        {[
          { num: "200+", label: "Brands Scaled" },
          { num: "5K+",  label: "Creator Network" },
          { num: "8×",   label: "Avg ROAS" },
          { num: "98%",  label: "Retention Rate" },
        ].map((s, i) => (
          <div key={i} className="text-center">
            <div className="font-heading font-bold text-2xl text-white mb-0.5">{s.num}</div>
            <div className="text-[11px] text-[#6B7280] tracking-widest uppercase font-body">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ animation: "fadeUp 0.6s 1.6s ease both" }}>
        <span className="text-[10px] text-[#6B7280] tracking-widest uppercase font-body">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-blue-500 to-transparent" style={{ animation: "scrollLine 2s ease-in-out infinite" }} />
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(36px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes particleFly {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          10%  { opacity: 0.7; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(-95vh) translateX(var(--dx)); opacity: 0; }
        }
        @keyframes scrollLine {
          0%,100% { transform: scaleY(0); transform-origin: top; }
          50%      { transform: scaleY(1); transform-origin: top; }
        }
      `}</style>
    </section>
  );
}
