"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiClipboard, FiCheck, FiArrowRight, FiAlertCircle } from "react-icons/fi";

const testingServices = [
  {
    title: "EICR Report",
    desc: "Electrical Installation Condition Report — required for landlords every 5 years and recommended for all homeowners when buying or selling.",
    icon: FiClipboard,
    required: true,
  },
  {
    title: "Electrical Testing",
    desc: "Full testing of circuits, RCDs, wiring and earthing to identify any potential faults or safety issues.",
    icon: FiCheck,
    required: false,
  },
  {
    title: "Electrical Inspection",
    desc: "Visual and physical inspection of your electrical installation. Great peace of mind for older properties.",
    icon: FiClipboard,
    required: false,
  },
  {
    title: "Safety Certificates",
    desc: "Certificates issued upon completion of new installations and upgrades — required for building regulations compliance.",
    icon: FiCheck,
    required: false,
  },
];

export default function TestingSection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* EICR Landlord callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="accent-card p-6 flex gap-4 items-start mb-12"
        >
          <FiAlertCircle className="text-yellow text-2xl shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display font-semibold text-white mb-1">Landlord? EICR is a legal requirement.</h3>
            <p className="text-slate-text text-sm leading-relaxed">
              Since 1 April 2021, all private rental properties in England require a valid Electrical Installation Condition Report (EICR) carried out by a qualified electrician every 5 years. We can help you stay compliant.
            </p>
            <Link href="/contact" className="text-yellow font-semibold text-sm mt-3 inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
              Book an EICR <FiArrowRight />
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          {testingServices.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.08 }}
                className="glass-card p-7"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-steel/10 border border-steel/25 flex items-center justify-center shrink-0">
                    <Icon className="text-steel-light text-lg" />
                  </div>
                  <h3 className="font-display font-semibold text-white text-lg">{s.title}</h3>
                  {s.required && (
                    <span className="pill-badge text-xs font-accent px-2 py-0.5 rounded-full ml-auto">Required by law</span>
                  )}
                </div>
                <p className="text-slate-text text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/contact" className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base">
            Book a Test or Inspection <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
