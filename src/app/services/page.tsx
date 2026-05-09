import { Target, Clapperboard, Users2, Megaphone, BarChart2, Handshake, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Target, num: "01",
    title: "Strategy Development",
    shortDesc: "Data-backed campaign strategy aligned to your revenue goals.",
    longDesc: "We start with a deep brand audit, competitor analysis, and audience mapping. Every campaign brief is architected around what actually moves your revenue — not just impressions. We identify the right creator categories, platforms, and content formats before a single creator is briefed.",
    deliverables: ["Brand & Audience Audit", "Platform Strategy", "Campaign Brief", "KPI Framework", "Timeline & Budget Plan"],
    color: "#3B82F6",
  },
  {
    icon: Clapperboard, num: "02",
    title: "Content Creation",
    shortDesc: "High-converting UGC, Reels, and brand films by vetted creators.",
    longDesc: "Our creators produce thumb-stopping content engineered to perform. From short-form Reels and YouTube integrations to long-form brand films and podcast features — every piece is reviewed against your brief before publishing.",
    deliverables: ["UGC & Short-form Reels", "YouTube Integrations", "Brand Films", "Story & Static Posts", "Content Calendar Management"],
    color: "#60A5FA",
  },
  {
    icon: Users2, num: "03",
    title: "Influencer Matching",
    shortDesc: "8,000+ verified creators matched by engagement and brand fit.",
    longDesc: "We don't pitch follower counts. Every creator in our network is audited for engagement authenticity, audience demographics, fake follower percentage, and brand safety. You get matched to creators your audience already trusts.",
    deliverables: ["Fraud-Proofed Creator Profiles", "Audience Overlap Analysis", "Niche Category Matching", "Brand Safety Vetting", "Shortlist & Approval"],
    color: "#93C5FD",
  },
  {
    icon: Megaphone, num: "04",
    title: "Campaign Management",
    shortDesc: "End-to-end execution from briefs to timed, algorithmic publishing.",
    longDesc: "We handle every moving part — contracts, NDAs, content briefs, revision cycles, compliance, and publishing schedules. Our team ensures every post goes live at the optimal time for maximum algorithmic reach.",
    deliverables: ["Creator Contracts & NDAs", "Content Brief & Revisions", "Compliance Review", "Publishing Schedule", "Real-time Coordination"],
    color: "#3B82F6",
  },
  {
    icon: BarChart2, num: "05",
    title: "Analytics & Reporting",
    shortDesc: "Real-time dashboards tracking ROAS, conversions, and sentiment.",
    longDesc: "No vanity metrics. Our reporting ties every campaign touchpoint to real business outcomes — sales, sign-ups, traffic, and brand recall. You get weekly reports and a live dashboard with full attribution data.",
    deliverables: ["Live Performance Dashboard", "ROAS & Attribution Tracking", "Weekly Reports", "Audience Sentiment Analysis", "Campaign Post-Mortem"],
    color: "#60A5FA",
  },
  {
    icon: Handshake, num: "06",
    title: "Brand Partnerships",
    shortDesc: "Long-term ambassador programs that build lasting brand equity.",
    longDesc: "Beyond one-off campaigns, we build strategic ambassador relationships that compound over time. Long-term partnerships drive higher trust, better content quality, and significantly lower CPM as the creator-brand relationship deepens.",
    deliverables: ["Ambassador Program Design", "Equity Deal Structuring", "Long-term Content Calendar", "Co-creation Strategy", "Partnership Analytics"],
    color: "#93C5FD",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24 pb-20">
      {/* Hero */}
      <section className="py-20 px-5 sm:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(59,130,246,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">Our Services</span>
          </div>
          <h1 className="font-heading font-extrabold text-[clamp(34px,5vw,66px)] text-white leading-tight mb-5">
            Everything You Need to<br /><span className="gradient-text">Scale With Influence</span>
          </h1>
          <p className="text-[#9CA3AF] text-lg max-w-xl mx-auto leading-relaxed mb-8">
            End-to-end influencer marketing services — from strategy and creator matching to execution, analytics, and long-term brand partnerships.
          </p>
          <Link href="/contact?book=true" className="btn-primary px-7 py-3 text-sm inline-flex">
            Get a Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col gap-8">
          {services.map(({ icon: Icon, num, title, shortDesc, longDesc, deliverables, color }, i) => (
            <div
              key={num}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 rounded-2xl border border-[#1A1A1A] bg-[#0F0F0F] hover:border-[#3B82F6]/20 transition-all duration-300 ${i % 2 === 1 ? "" : ""}`}
            >
              {/* Info */}
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}12`, border: `1px solid ${color}20` }}>
                    <Icon size={22} color={color} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563]">{num}</span>
                </div>
                <h2 className="font-heading font-bold text-2xl text-white mb-3">{title}</h2>
                <p className="text-[#6B7280] text-sm mb-4 font-medium">{shortDesc}</p>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">{longDesc}</p>
              </div>

              {/* Deliverables */}
              <div className={`bg-[#111111] rounded-2xl p-6 border border-[#1A1A1A] ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3B82F6] mb-4">What&apos;s Included</div>
                <ul className="flex flex-col gap-3">
                  {deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 text-sm text-[#D1D5DB]">
                      <span className="w-5 h-5 rounded-full bg-[#3B82F6]/12 border border-[#3B82F6]/25 flex items-center justify-center flex-shrink-0">
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-[#1A1A1A]">
                  <Link href="/contact?book=true" className="text-sm font-semibold text-[#3B82F6] hover:text-[#60A5FA] transition-colors flex items-center gap-1.5">
                    Get started with {title} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center">
        <div className="bg-[#111111] rounded-3xl border border-[#1A1A1A] p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />
          <h2 className="font-heading font-bold text-3xl text-white mb-4 relative">
            Ready to launch your campaign?
          </h2>
          <p className="text-[#6B7280] mb-8 relative">Get a custom strategy tailored to your brand in 48 hours.</p>
          <Link href="/contact" className="btn-primary px-8 py-3.5 text-base relative inline-flex">
            Book a Free Strategy Call <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
