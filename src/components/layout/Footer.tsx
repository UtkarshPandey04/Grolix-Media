import Link from "next/link";
import Image from "next/image";

const services = ["Campaign Strategy", "Content Creation", "Influencer Matching", "Campaign Management", "Analytics & Reporting", "Brand Partnerships"];
const company  = ["About Us", "Services", "Contact", "Careers", "Blog"];

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#1A1A1A]">
      {/* Main */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden ring-1 ring-[#3B82F6]/20">
              <Image src="/logo.jpeg" alt="Grolix Media" fill sizes="36px" className="object-cover" />
            </div>
            <div>
              <div className="font-heading font-bold text-white leading-none">Grolix</div>
              <div className="font-heading text-[#3B82F6] text-xs font-semibold tracking-[0.18em] uppercase leading-none mt-0.5">Media</div>
            </div>
          </Link>
          <p className="text-[#6B7280] text-sm leading-relaxed mb-6 max-w-[220px]">
            Where Influence Meets Impact. Data-driven campaigns that deliver real growth.
          </p>
          <div className="flex gap-3">
            {["Instagram", "LinkedIn", "X", "YouTube"].map((s) => (
              <a key={s} href="#" className="w-8 h-8 rounded-lg border border-[#2A2A2A] flex items-center justify-center text-[#6B7280] hover:border-[#3B82F6]/50 hover:text-[#3B82F6] transition-all text-xs font-bold">
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3B82F6] mb-5">Services</h4>
          <ul className="flex flex-col gap-2.5">
            {services.map((s) => (
              <li key={s}><Link href="/services" className="text-sm text-[#6B7280] hover:text-white transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3B82F6] mb-5">Company</h4>
          <ul className="flex flex-col gap-2.5">
            {company.map((c) => (
              <li key={c}><Link href="#" className="text-sm text-[#6B7280] hover:text-white transition-colors">{c}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#3B82F6] mb-5">Contact</h4>
          <ul className="flex flex-col gap-3 text-sm text-[#6B7280]">
            <li><a href="mailto:hello@grolixmedia.com" className="hover:text-white transition-colors">hello@grolixmedia.com</a></li>
            <li><a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`} className="hover:text-white transition-colors">WhatsApp Us →</a></li>
            <li className="text-[#4B5563]">Mon–Sat, 10AM–7PM IST</li>
            <li className="text-[#4B5563]">India · Available Globally</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#1A1A1A] px-5 sm:px-8 py-5 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#4B5563]">
        <span>© 2026 Grolix Media. All rights reserved.</span>
        <span className="flex gap-4">
          <Link href="#" className="hover:text-[#6B7280] transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-[#6B7280] transition-colors">Terms of Service</Link>
        </span>
      </div>
    </footer>
  );
}
