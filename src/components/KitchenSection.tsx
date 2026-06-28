"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiTool, FiCheck, FiArrowRight } from "react-icons/fi";

const kitchenServices = [
  { title: "Complete Kitchen Wiring", desc: "Full electrical installation for new and refurbished kitchens." },
  { title: "LED Under Cabinet Lighting", desc: "Warm white LED strips for a premium, modern look." },
  { title: "Plinth Lighting", desc: "Subtle floor-level lighting for atmosphere and safety." },
  { title: "Motion Sensor Lighting", desc: "Auto-on pantry and utility lighting — energy efficient." },
  { title: "Wireless Switching", desc: "Retrofit wireless switches — no chasing required." },
  { title: "Appliance Connections", desc: "Induction hobs, ovens and extractor fans wired correctly." },
  { title: "Premium Accessories", desc: "Brushed chrome sockets and switches for a quality finish." },
  { title: "Smart Controls", desc: "Smart receivers and controls integrated into your kitchen." },
];

export default function KitchenSection() {
  return (
    <section className="section-padding bg-navy-deep relative overflow-hidden">
      <div className="blob w-80 h-80 bg-steel/12 bottom-0 left-0 animate-blob-drift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            Kitchen Electrical
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Kitchen electrics that{" "}
            <span className="text-gradient-steel">look as good as they work.</span>
          </h2>
          <p className="text-slate-text text-lg max-w-2xl leading-relaxed">
            We work closely with kitchen fitters and renovation specialists — including Holloway Kitchens & Bathrooms and JH Home Improvements — to deliver electrical installations that complement a premium finish.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {kitchenServices.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.07 }}
              className="glass-card p-5"
            >
              <FiCheck className="text-steel-light text-lg mb-3" />
              <h3 className="font-display font-semibold text-white text-sm mb-1">{s.title}</h3>
              <p className="text-slate-text text-xs leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4"
        >
          <Link href="/contact" className="btn-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm">
            Discuss Your Kitchen Project <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
