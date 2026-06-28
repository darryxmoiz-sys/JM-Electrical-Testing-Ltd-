"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const featured = [
  {
    category: "Kitchen Renovation",
    title: "Complete Kitchen Electrical — Holloway Kitchens",
    desc: "Full electrical installation for a kitchen renovation project. LED under-cabinet lighting, wireless switching systems, motion sensor pantry lighting, appliance wiring and premium brushed chrome socket & switch installation.",
    tags: ["LED Lighting", "Wireless Switching", "Motion Sensors", "Appliance Wiring"],
    emoji: "🍳",
    grad: "from-yellow/20 to-steel/10",
  },
  {
    category: "EV Charger Installation",
    title: "Hypervolt Home EV Charger — Surge Protected",
    desc: "Hypervolt EV charger installed with dedicated circuit, isolation switch and surge protection device. Fully tested and certified to OZEV standards. Clean, professional finish with minimal disruption.",
    tags: ["Hypervolt", "Surge Protection", "Dedicated Circuit", "OZEV Certified"],
    emoji: "⚡",
    grad: "from-steel/20 to-yellow/10",
  },
  {
    category: "Consumer Unit Upgrade",
    title: "Full Consumer Unit Replacement",
    desc: "Old fuse board replaced with a modern consumer unit compliant with current BS 7671 regulations. Full inspection, testing and EICR certificate issued on completion.",
    tags: ["Consumer Unit", "EICR", "BS 7671", "Certified"],
    emoji: "🔌",
    grad: "from-yellow/15 to-steel/15",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="blob w-80 h-80 bg-steel/12 bottom-0 left-0 animate-blob-drift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <div>
            <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
              Featured Work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Recent projects.{" "}
              <span className="text-gradient-steel">Real results.</span>
            </h2>
          </div>
          <Link href="/projects" className="text-yellow font-semibold text-sm inline-flex items-center gap-1.5 hover:gap-2.5 transition-all shrink-0">
            All projects <FiArrowRight />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <div className={`h-40 bg-gradient-to-br ${p.grad} flex items-center justify-center text-6xl border-b border-white/6`}>
                {p.emoji}
              </div>
              <div className="p-6">
                <span className="pill-badge-steel text-xs font-accent px-2.5 py-1 rounded-full">{p.category}</span>
                <h3 className="font-display font-semibold text-white text-base mt-3 mb-2">{p.title}</h3>
                <p className="text-slate-text text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="bg-navy-mid text-slate-text text-xs px-2 py-0.5 rounded-md border border-white/6">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
