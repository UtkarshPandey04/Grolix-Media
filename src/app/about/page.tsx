import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Target, Zap, TrendingUp } from "lucide-react";

const values = [
  { icon: Target,     title: "Performance-First",  desc: "Every decision traces back to your revenue goals. No vanity metrics — ever." },
  { icon: Zap,        title: "Radical Transparency", desc: "You see every rupee, every click, and every creator action in real time." },
  { icon: TrendingUp, title: "Compounding Growth",  desc: "We build campaigns that get better every cycle — not one-hit wonders." },
];

const stats = [
  { value: "200+", label: "Campaigns Delivered" },
  { value: "8K+",  label: "Verified Creators" },
  { value: "9×",   label: "Average ROAS" },
  { value: "97%",  label: "Client Retention" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-20">
      {/* Hero */}
      <section className="py-20 px-5 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(59,130,246,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">About Grolix Media</span>
            </div>
            <h1 className="font-heading font-extrabold text-[clamp(34px,5vw,64px)] text-white leading-tight mb-6">
              Where <span className="gradient-text">Influence</span><br />Meets Impact
            </h1>
            <p className="text-[#9CA3AF] text-lg leading-relaxed mb-6">
              Grolix Media was built for brands that refuse to settle for vanity metrics. We are a data-driven influencer marketing and talent management agency, obsessed with one thing: <span className="text-white font-medium">measurable, compounding growth.</span>
            </p>
            <p className="text-[#6B7280] leading-relaxed mb-8">
              Our team blends creative intuition with data science. Every campaign is architected around your revenue goals — not impressions. We test, learn, and scale what works — relentlessly.
            </p>
            <Link href="/contact?book=true" className="btn-primary px-7 py-3 text-sm inline-flex">
              Work With Us <ArrowRight size={16} />
            </Link>
          </div>

          {/* Visual */}
          <div className="relative h-[440px] rounded-3xl overflow-hidden border border-[#1A1A1A]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/20 via-[#111111] to-[#0B0B0B]" />
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative w-32 h-32 rounded-3xl overflow-hidden ring-2 ring-[#3B82F6]/30 ring-offset-4 ring-offset-[#111111]">
                <Image src="/logo.jpeg" alt="Grolix Media" fill sizes="128px" className="object-cover" />
              </div>
            </div>
            {/* Float cards */}
            <div className="absolute bottom-8 left-6 right-6 glass rounded-2xl p-4 border border-[#3B82F6]/15">
              <div className="text-xs text-[#3B82F6] uppercase tracking-wider mb-1">Our Mission</div>
              <div className="text-white text-sm font-semibold">Make influence the most accountable channel in your marketing mix.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-5 sm:px-8 border-y border-[#1A1A1A] bg-[#0D0D0D]">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <div className="font-heading font-extrabold text-4xl gradient-text mb-1">{value}</div>
              <div className="text-xs text-[#4B5563] uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">Our Values</span>
            </div>
            <h2 className="font-heading font-bold text-[clamp(26px,4vw,48px)] text-white">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-8 border border-[#1A1A1A] hover:border-[#3B82F6]/25 transition-all group text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                  <Icon size={24} color="#3B82F6" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-white mb-3">{title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform tags */}
      <section className="pb-20 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#4B5563] mb-6">Platforms we dominate</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {["Instagram","YouTube","Reels","LinkedIn","Podcasts","OTT","Live Events","Shorts","Twitter/X"].map(p=>(
              <span key={p} className="px-4 py-2 rounded-lg border border-[#2A2A2A] text-sm text-[#6B7280] bg-[#111111] hover:border-[#3B82F6]/30 hover:text-white transition-all">{p}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
