"use client";
import { motion } from "framer-motion";
import { FiHome, FiClipboard, FiZap, FiTool, FiSettings, FiCpu, FiCheck } from "react-icons/fi";

const serviceCategories = [
  {
    icon: FiHome,
    title: "Domestic Electrical Services",
    desc: "Reliable, compliant electrical work for homes across Oxfordshire and Buckinghamshire.",
    color: "yellow",
    items: [
      "Full House Rewiring",
      "Partial Rewiring",
      "Electrical Repairs & Fault Finding",
      "Consumer Unit Replacement",
      "Fuse Board Upgrades",
      "Additional Sockets",
      "Indoor & Outdoor Lighting",
      "Garden Lighting",
      "Smoke Alarm Installation",
    ],
  },
  {
    icon: FiClipboard,
    title: "Testing & Inspection",
    desc: "NICEIC certified testing and inspection for domestic and commercial properties.",
    color: "steel",
    items: [
      "EICR Reports",
      "Electrical Testing",
      "Electrical Inspection",
      "Electrical Safety Certificates",
      "Compliance Checks",
      "Pre-purchase Inspections",
    ],
  },
  {
    icon: FiZap,
    title: "EV Charger Installation",
    desc: "Future-proof EV charging at home and on commercial premises.",
    color: "yellow",
    items: [
      "Home EV Charger Installation",
      "Commercial EV Charger Installation",
      "Hypervolt Charger Installation",
      "Rolec EVO Charger Installation",
      "Dedicated Circuits",
      "Isolation Switch Installation",
      "Surge Protection Devices",
      "Testing & Certification",
    ],
  },
  {
    icon: FiTool,
    title: "Kitchen Electrical Installations",
    desc: "Complete kitchen wiring solutions — new builds and renovations.",
    color: "steel",
    items: [
      "Complete Kitchen Wiring",
      "Under Cabinet LED Lighting",
      "Plinth Lighting",
      "Appliance Connections",
      "Induction Hob Wiring",
      "Oven Installation",
      "Extractor Fan Wiring",
      "Motion Sensor Lighting",
      "Socket & Switch Installation",
      "Brushed Chrome Accessories",
    ],
  },
  {
    icon: FiSettings,
    title: "Commercial Electrical Services",
    desc: "Professional electrical services for businesses, offices and commercial premises.",
    color: "yellow",
    items: [
      "Commercial Installations",
      "Electrical Maintenance",
      "Testing & Inspection",
      "Electrical Upgrades",
      "Compliance Work",
    ],
  },
  {
    icon: FiCpu,
    title: "Smart Home Electrical",
    desc: "Modern, wireless electrical solutions for contemporary homes.",
    color: "steel",
    items: [
      "Wireless Switches",
      "Smart Receivers",
      "Motion Sensors",
      "LED Lighting Systems",
      "Energy Efficient Installations",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {serviceCategories.map((cat, i) => {
            const Icon = cat.icon;
            const isYellow = cat.color === "yellow";
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.1 }}
                className="glass-card p-7"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                  isYellow ? "bg-yellow/10 border border-yellow/25" : "bg-steel/10 border border-steel/25"
                }`}>
                  <Icon className={`text-xl ${isYellow ? "text-yellow" : "text-steel-light"}`} />
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-2">{cat.title}</h3>
                <p className="text-slate-text text-sm mb-5 leading-relaxed">{cat.desc}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-text">
                      <FiCheck className={`mt-0.5 shrink-0 ${isYellow ? "text-yellow" : "text-steel-light"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
