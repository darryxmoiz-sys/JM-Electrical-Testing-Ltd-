"use client";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

const values = [
  "Safety — every job starts and ends with safety.",
  "Quality — high standard of workmanship on every installation.",
  "Reliability — we turn up when we say we will.",
  "Compliance — fully compliant with current UK regulations.",
  "Honesty — transparent quotes, no hidden extras.",
  "Attention to detail — clean finish, always.",
];

const partners = [
  { name: "Holloway Kitchens & Bathrooms", desc: "Kitchen and bathroom renovation specialists." },
  { name: "JH Home Improvements", desc: "Home improvement and renovation contractors." },
];

export default function AboutSection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="blob w-80 h-80 bg-steel/12 top-0 right-0 animate-blob-drift-slow" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
              About Us
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-6">
              12 years. One standard.{" "}
              <span className="text-gradient">Always happy to help.</span>
            </h2>
            <div className="space-y-4 text-slate-text text-base leading-relaxed">
              <p>
                JM Electrical & Testing Ltd is run by Jamie — a NICEIC registered electrician with over 12 years of domestic and commercial electrical experience. Based in Arncott, Oxfordshire, we cover the wider Oxfordshire and Buckinghamshire area.
              </p>
              <p>
                Every job we take on — whether it's a single socket or a full commercial installation — is carried out to the same high standard. We believe in doing things properly: the right materials, the right method, and the right finish.
              </p>
              <p>
                We work closely with kitchen fitters and renovation contractors to deliver electrical solutions that complement a premium finish. No mess, minimal disruption, and always fully tested and certified on completion.
              </p>
              <p>
                Free no-obligation quotes across Oxfordshire and Buckinghamshire. Give Jamie a call or send an email — always happy to help.
              </p>
            </div>
          </motion.div>

          {/* Values + Partners */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Values */}
            <div className="glass-card p-7">
              <h3 className="font-display font-bold text-white text-lg mb-5">Our Values</h3>
              <ul className="space-y-3">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-sm text-slate-text">
                    <FiCheck className="text-yellow shrink-0 mt-0.5" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>

            {/* Partners */}
            <div className="glass-card p-7">
              <h3 className="font-display font-bold text-white text-lg mb-5">Business Partners</h3>
              <div className="space-y-4">
                {partners.map((p) => (
                  <div key={p.name} className="border-l-2 border-yellow/40 pl-4">
                    <div className="text-white font-semibold text-sm">{p.name}</div>
                    <div className="text-slate-text text-xs mt-0.5">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* NICEIC badge */}
            <div className="accent-card p-6 text-center">
              <div className="font-display font-extrabold text-4xl text-yellow mb-1">NICEIC</div>
              <div className="text-white font-semibold text-sm mb-1">Registered Contractor</div>
              <div className="text-slate-text text-xs">All work certified to the highest standards</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
