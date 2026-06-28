"use client";
import { motion } from "framer-motion";
import { FiShield, FiAward, FiCheckSquare, FiUsers, FiMessageCircle, FiStar } from "react-icons/fi";

const reasons = [
  { icon: FiShield, title: "NICEIC Registered", desc: "All work certified to the highest standards. Every job signed off with the correct paperwork." },
  { icon: FiAward, title: "12+ Years Experience", desc: "Over a decade of domestic and commercial electrical work across Oxfordshire and Buckinghamshire." },
  { icon: FiCheckSquare, title: "Fully Regulation Compliant", desc: "Every installation meets current UK electrical regulations. No grey areas, no shortcuts." },
  { icon: FiUsers, title: "Domestic & Commercial", desc: "From family homes to commercial properties — we have the experience to handle it all." },
  { icon: FiMessageCircle, title: "Free No-Obligation Quotes", desc: "Always happy to discuss your project and provide an honest, transparent quote at no cost." },
  { icon: FiStar, title: "Always Happy to Help", desc: "Reliable, professional service from start to finish. Clean work, minimal disruption, every time." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-navy-deep relative overflow-hidden">
      <div className="blob w-96 h-96 bg-yellow/5 top-0 right-0 animate-blob-drift-slow" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            The standard that keeps people{" "}
            <span className="text-gradient">coming back.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.07 }}
                className="accent-card p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-yellow/10 border border-yellow/20 flex items-center justify-center mb-4">
                  <Icon className="text-yellow text-lg" />
                </div>
                <h3 className="font-display font-semibold text-white text-base mb-2">{r.title}</h3>
                <p className="text-slate-text text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
