const items = [
  "Influencer Marketing", "Content Creation", "Brand Strategy",
  "Campaign Analytics", "Talent Management", "Creator Economy",
  "Performance Campaigns", "Brand Partnerships", "D2C Growth",
  "ROI-Driven Marketing", "Data Intelligence", "Influencer Matching",
];

export default function Ticker() {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden bg-[#111111] border-y border-[#1A1A1A] py-4 relative">
      <div className="flex gap-0 animate-ticker whitespace-nowrap" style={{ width: "max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-8 text-sm font-medium text-[#4B5563]">
            <span className="w-1 h-1 rounded-full bg-[#3B82F6] flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
