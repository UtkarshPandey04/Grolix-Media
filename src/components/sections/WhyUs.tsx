import { CheckCircle2, TrendingUp, ShieldCheck, Layers } from "lucide-react";

const reasons = [
  {
    icon: TrendingUp,
    title: "Performance-First",
    desc: "Every campaign metric ties directly to your revenue targets. We track what moves the needle — not impressions.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Creator Network",
    desc: "8,000+ pre-vetted creators with fraud-proofed engagement, authentic audiences, and niche expertise.",
  },
  {
    icon: Layers,
    title: "Full Transparency",
    desc: "Real-time reporting dashboards — see every rupee, every click, and every conversion as it happens.",
  },
  {
    icon: CheckCircle2,
    title: "Scalable Systems",
    desc: "From 5 creators to 500 — our infrastructure handles volume without sacrificing content quality.",
  },
];

const logos = ["D2C Brands", "Beauty", "Fashion", "Wellness", "FinTech", "Lifestyle", "Food & Bev", "EdTech"];

export default function WhyUs() {
  return (
    <section id="why" className="py-28 px-5 sm:px-8 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">Why Grolix</span>
          </div>
          <h2 className="reveal font-heading font-bold text-[clamp(28px,4vw,54px)] text-white leading-tight mb-4">
            Not Just an Agency.<br /><span className="gradient-text">A Growth Partner.</span>
          </h2>
        </div>

        {/* Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
          {reasons.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="reveal flex gap-5 glass rounded-2xl p-7 card-hover border border-[#1A1A1A]"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon size={20} color="#3B82F6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white mb-1.5">{title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Category band */}
        <div className="reveal">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-[#4B5563] mb-6">Trusted across industries</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {logos.map((l) => (
              <span
                key={l}
                className="px-4 py-2 rounded-lg border border-[#2A2A2A] text-sm text-[#6B7280] bg-[#111111] hover:border-[#3B82F6]/30 hover:text-white transition-all"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
