"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiHome, FiClipboard, FiZap, FiSun, FiTool, FiCpu, FiArrowRight } from "react-icons/fi";

const previewServices = [
  { title: "Domestic Electrical", icon: FiHome, grad: "from-yellow to-yellow-dark", desc: "Full rewires, partial rewires, sockets, lighting, fault finding and repairs." },
  { title: "Testing & Inspection", icon: FiClipboard, grad: "from-steel to-steel-light", desc: "EICR reports, safety checks, electrical certificates and compliance work." },
  { title: "EV Charger Installation", icon: FiZap, grad: "from-yellow to-steel", desc: "Hypervolt & Rolec EVO chargers — home and commercial, fully certified." },
  { title: "Kitchen Electrical", icon: FiTool, grad: "from-steel to-yellow", desc: "Complete kitchen wiring, LED lighting, appliance connections and premium accessories." },
  { title: "Consumer Unit Upgrades", icon: FiSun, grad: "from-yellow-dark to-steel", desc: "Fuse board and consumer unit replacement to current regulations." },
  { title: "Smart Home", icon: FiCpu, grad: "from-steel-light to-yellow", desc: "Wireless switches, smart receivers, motion sensors and LED systems." },
];

export default function ServicesPreview() {
  return (
    <section id="services" className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <div className="max-w-xl">
            <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
              What We Do
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
              Everything electrical.
              <br />
              <span className="text-gradient-steel">All under one roof.</span>
            </h2>
          </div>
          <Link href="/services" className="text-yellow font-semibold text-sm inline-flex items-center gap-1.5 hover:gap-2.5 transition-all shrink-0">
            View all services <FiArrowRight />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {previewServices.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
              >
                <Link href="/services" className="glass-card p-6 flex flex-col h-full block">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.grad} flex items-center justify-center mb-5 shrink-0`}>
                    <Icon className="text-navy-deep text-lg" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-white mb-2">{s.title}</h3>
                  <p className="text-slate-text text-sm leading-relaxed flex-1">{s.desc}</p>
                  <span className="text-yellow font-semibold text-sm mt-4 inline-flex items-center gap-1.5">
                    Learn more →
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
