import { Target, Clapperboard, Users2, BarChart2, Handshake, Megaphone } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Target,
    title: "Strategy Development",
    desc: "Data-backed campaign strategies aligned to your revenue goals, audience, and market position.",
    color: "#3B82F6",
  },
  {
    icon: Clapperboard,
    title: "Content Creation",
    desc: "High-converting UGC, Reels, and brand films by vetted creators built to perform on every platform.",
    color: "#60A5FA",
  },
  {
    icon: Users2,
    title: "Influencer Matching",
    desc: "Access 8,000+ verified creators matched by engagement authenticity, audience fit, and brand alignment.",
    color: "#93C5FD",
  },
  {
    icon: Megaphone,
    title: "Campaign Management",
    desc: "End-to-end campaign execution — from creator briefs and approvals to timed, algorithmic publishing.",
    color: "#3B82F6",
  },
  {
    icon: BarChart2,
    title: "Analytics & Reporting",
    desc: "Real-time dashboards tracking impressions, conversions, ROAS, and brand sentiment transparently.",
    color: "#60A5FA",
  },
  {
    icon: Handshake,
    title: "Brand Partnerships",
    desc: "Long-term ambassador programs and exclusive creator-brand equity deals that compound over time.",
    color: "#93C5FD",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-5 sm:px-8 relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(59,130,246,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">What We Do</span>
          </div>
          <h2 className="reveal font-heading font-bold text-[clamp(28px,4vw,54px)] text-white leading-tight mb-4">
            Full-Stack Influencer<br />
            <span className="gradient-text">Marketing Services</span>
          </h2>
          <p className="reveal text-[#6B7280] max-w-lg mx-auto text-base leading-relaxed">
            Everything you need to launch, scale, and measure influencer campaigns that actually convert.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="reveal glass rounded-2xl p-7 card-hover border border-[#1A1A1A] group relative overflow-hidden"
            >
              {/* Subtle glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 30% 30%, ${color}08 0%, transparent 70%)` }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative"
                style={{ background: `${color}12`, border: `1px solid ${color}20` }}
              >
                <Icon size={22} color={color} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-white mb-2 relative">{title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed relative">{desc}</p>
              <div className="mt-5 relative">
                <span className="text-xs font-semibold text-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Learn more →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal text-center mt-12">
          <Link href="/services" className="btn-outline inline-flex text-sm px-7 py-3">
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
