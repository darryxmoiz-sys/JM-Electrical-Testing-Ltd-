"use client";
import { motion } from "framer-motion";

const projects = [
  {
    category: "Kitchen Renovation",
    title: "Kitchen Electrical — Holloway Kitchens",
    desc: "Complete electrical installation including LED under-cabinet lighting, wireless switching, motion sensor pantry lighting, appliance wiring and brushed chrome accessories.",
    tags: ["LED Lighting", "Wireless Switching", "Motion Sensors", "Premium Finish"],
    emoji: "🍳",
  },
  {
    category: "EV Charger",
    title: "Hypervolt Home Installation — Oxford",
    desc: "Hypervolt EV charger installed with dedicated circuit, isolation switch and surge protection device. Fully tested and OZEV certified.",
    tags: ["Hypervolt", "Surge Protection", "Dedicated Circuit"],
    emoji: "⚡",
  },
  {
    category: "Consumer Unit",
    title: "Consumer Unit Replacement — Bicester",
    desc: "Old fuse board replaced with modern consumer unit. Full inspection, testing and EICR certificate issued.",
    tags: ["Consumer Unit", "EICR", "BS 7671"],
    emoji: "🔌",
  },
  {
    category: "EV Charger",
    title: "Rolec EVO Commercial Installation",
    desc: "Rolec EVO smart charger installed on a commercial premises. Dedicated circuit, testing and full certification.",
    tags: ["Rolec EVO", "Commercial", "Certified"],
    emoji: "🏢",
  },
  {
    category: "Lighting",
    title: "Garden & Outdoor Lighting — Thame",
    desc: "Full outdoor lighting installation including path lighting, security lighting and garden feature lighting. IP-rated fittings throughout.",
    tags: ["Outdoor Lighting", "IP Rated", "Garden Lighting"],
    emoji: "💡",
  },
  {
    category: "Testing",
    title: "EICR — Landlord Compliance, Aylesbury",
    desc: "Full EICR inspection on a rental property. Faults identified, remedial work completed, certificate issued — all in one visit.",
    tags: ["EICR", "Landlord", "Compliance"],
    emoji: "📋",
  },
  {
    category: "Domestic",
    title: "Full House Rewire — Banbury",
    desc: "Complete rewire of a 4-bedroom house. All circuits replaced, new consumer unit installed, full testing and certification.",
    tags: ["Rewire", "Consumer Unit", "Full House"],
    emoji: "🏠",
  },
  {
    category: "Smart Home",
    title: "Wireless Switching System — Didcot",
    desc: "Retrofit wireless switching system installed throughout a 3-bedroom home. No chasing, minimal disruption, smart controls.",
    tags: ["Wireless Switches", "Smart Home", "No Chasing"],
    emoji: "📱",
  },
];

export default function ProjectsSection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              className="glass-card overflow-hidden"
            >
              <div className="h-32 bg-gradient-to-br from-navy-mid to-navy-light flex items-center justify-center text-5xl border-b border-white/6">
                {p.emoji}
              </div>
              <div className="p-5">
                <span className="pill-badge-steel text-xs font-accent px-2.5 py-1 rounded-full">{p.category}</span>
                <h3 className="font-display font-semibold text-white text-base mt-3 mb-1.5">{p.title}</h3>
                <p className="text-slate-text text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="bg-navy-mid text-slate-text text-xs px-2 py-0.5 rounded border border-white/6">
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
