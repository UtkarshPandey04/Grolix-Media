const steps = [
  {
    num: "01",
    title: "Strategy",
    desc: "Deep brand audit, audience analysis, and goal-setting. We build your campaign DNA before anything launches.",
    tag: "Discovery & Planning",
  },
  {
    num: "02",
    title: "Creator Match",
    desc: "Hand-pick creators from our 8K+ network — precision-matched by audience quality, niche, and brand fit.",
    tag: "Talent Curation",
  },
  {
    num: "03",
    title: "Execution",
    desc: "Full campaign production — briefs, approvals, content review, and algorithmic publishing windows.",
    tag: "Campaign Launch",
  },
  {
    num: "04",
    title: "Scale",
    desc: "We amplify top-performing content with paid boosts, A/B tests, and iteration to compound results every cycle.",
    tag: "Optimise & Grow",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 px-5 sm:px-8 bg-[#0D0D0D] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/06 mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B82F6]">How We Work</span>
          </div>
          <h2 className="reveal font-heading font-bold text-[clamp(28px,4vw,54px)] text-white leading-tight mb-4">
            From Brief to <span className="gradient-text">Breakthrough</span>
          </h2>
          <p className="reveal text-[#6B7280] max-w-md mx-auto text-base">
            Our proven 4-step framework turns your goals into measurable, scalable outcomes.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent pointer-events-none" />

          {steps.map(({ num, title, desc, tag }, i) => (
            <div key={num} className="reveal relative" style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Number badge */}
              <div className="relative mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#111111] border border-[#2A2A2A] flex items-center justify-center mx-auto lg:mx-0 group-hover:border-[#3B82F6]/40 transition-colors relative z-10">
                  <span className="font-heading font-bold text-xl gradient-text">{num}</span>
                </div>
              </div>

              {/* Card */}
              <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-6 h-full card-hover group">
                <div className="inline-block px-2.5 py-1 rounded-md bg-[#3B82F6]/08 border border-[#3B82F6]/15 mb-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#3B82F6]">{tag}</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-2">{title}</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
