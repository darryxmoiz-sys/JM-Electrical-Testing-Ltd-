import Link from "next/link";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/ev-kitchen", label: "EV & Kitchen" },
  { href: "/testing", label: "Testing & Inspection" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-white/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow to-yellow-dark flex items-center justify-center">
                <span className="text-navy-deep font-display font-black text-sm">JM</span>
              </div>
              <div className="leading-none">
                <span className="font-display font-bold text-white text-sm block">JM Electrical</span>
                <span className="font-accent text-yellow text-[10px] tracking-widest uppercase">& Testing Ltd</span>
              </div>
            </div>
            <p className="text-slate-text text-sm leading-relaxed max-w-sm mb-5">
              NICEIC registered electrician with 12+ years experience. Domestic and commercial electrical services across Oxfordshire and Buckinghamshire. Always happy to help.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-lg bg-navy-mid border border-white/8 flex items-center justify-center text-slate-text hover:text-yellow hover:border-yellow/30 transition-colors">
                <FaFacebook size={15} />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-navy-mid border border-white/8 flex items-center justify-center text-slate-text hover:text-yellow hover:border-yellow/30 transition-colors">
                <FaInstagram size={15} />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-white font-display font-semibold text-sm mb-5">Pages</h3>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-text text-sm hover:text-yellow transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-display font-semibold text-sm mb-5">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+447852720840" className="flex items-center gap-2 text-slate-text text-sm hover:text-yellow transition-colors">
                  <FiPhone className="text-yellow shrink-0 text-sm" /> 07852 720840
                </a>
              </li>
              <li>
                <a href="mailto:jamie@jmelectricalandtesting.co.uk" className="flex items-start gap-2 text-slate-text text-sm hover:text-yellow transition-colors break-all">
                  <FiMail className="text-yellow shrink-0 text-sm mt-0.5" /> jamie@jmelectricalandtesting.co.uk
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-slate-text text-sm">
                  <FiMapPin className="text-yellow shrink-0 text-sm mt-0.5" />
                  <span>Arncott, Oxfordshire<br />Covering Oxon & Bucks</span>
                </div>
              </li>
            </ul>
            <div className="mt-5">
              <span className="pill-badge text-xs font-accent px-3 py-1 rounded-full">NICEIC Registered</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-text">
          <p>© {new Date().getFullYear()} JM Electrical & Testing Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
