import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-28 px-5 sm:px-8 relative overflow-hidden bg-[#0D0D0D]">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none animate-grid-drift" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(59,130,246,0.12)_0%,transparent_70%)] pointer-events-none" />
      {/* Animated ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#3B82F6]/06 animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#3B82F6]/10 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "6s" }} />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-7">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">Get Started Today</span>
        </div>

        <h2 className="reveal font-heading font-extrabold text-[clamp(32px,5vw,68px)] text-white leading-tight mb-6">
          Ready to <span className="gradient-text">Accelerate</span><br />Your Brand?
        </h2>

        <p className="reveal text-[#9CA3AF] text-lg max-w-md mx-auto leading-relaxed mb-10">
          Book a free strategy call. Get a custom campaign plan in 48 hours — no commitments.
        </p>

        <div className="reveal flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact?book=true"
            className="btn-primary px-8 py-3.5 text-base animate-pulse-blue"
          >
            Book a Free Strategy Call <ArrowRight size={18} />
          </Link>
          <Link href="/contact" className="btn-outline px-8 py-3.5 text-base">
            Send a Query
          </Link>
        </div>

        {/* Trust badges */}
        <div className="reveal flex items-center justify-center gap-6 mt-10 text-[#4B5563] text-xs">
          <span>✓ No commitment</span>
          <span className="w-px h-4 bg-[#2A2A2A]" />
          <span>✓ Strategy within 48hrs</span>
          <span className="w-px h-4 bg-[#2A2A2A]" />
          <span>✓ 100% data-driven</span>
        </div>
      </div>
    </section>
  );
}
