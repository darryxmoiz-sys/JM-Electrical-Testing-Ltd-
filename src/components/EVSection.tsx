"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiZap, FiCheck, FiArrowRight } from "react-icons/fi";

const chargers = [
  {
    name: "Hypervolt",
    desc: "Smart home EV charger with app control, solar integration and flexible tariff scheduling. Sleek, compact design — a popular choice for home installations.",
    features: ["App-controlled charging", "Solar panel integration", "Smart tariff scheduling", "OZEV approved"],
    emoji: "⚡",
  },
  {
    name: "Rolec EVO",
    desc: "Versatile and durable EV charger suitable for both domestic and commercial use. Available in a range of outputs and configurations.",
    features: ["Domestic & commercial", "Multiple output options", "Robust build quality", "OZEV approved"],
    emoji: "🔋",
  },
];

const whatsIncluded = [
  "Site survey and assessment",
  "Dedicated circuit installation",
  "Isolation switch",
  "Surge protection device",
  "Full electrical testing",
  "OZEV certification",
  "Clean, professional finish",
  "Aftercare & support",
];

export default function EVSection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="blob w-96 h-96 bg-yellow/8 -top-20 right-0 animate-blob-drift-slow" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            EV Charger Installation
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Charge at home.{" "}
            <span className="text-gradient">Done properly.</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl leading-relaxed">
            NICEIC registered EV charger installation across Oxfordshire and Buckinghamshire. We install Hypervolt and Rolec EVO chargers — both home and commercial — fully certified and surge protected.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {chargers.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-7"
            >
              <div className="text-5xl mb-5">{c.emoji}</div>
              <h3 className="font-display font-bold text-white text-xl mb-2">{c.name}</h3>
              <p className="text-slate-text text-sm leading-relaxed mb-5">{c.desc}</p>
              <ul className="space-y-2">
                {c.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-text">
                    <FiCheck className="text-yellow shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* What's included */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="accent-card p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <FiZap className="text-yellow text-2xl" />
            <h3 className="font-display font-bold text-white text-xl">What's included with every installation</h3>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {whatsIncluded.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-text">
                <FiCheck className="text-yellow shrink-0" /> {item}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm">
            Get a Quote <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
