"use client";
import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";

const primaryAreas = ["Oxford", "Didcot", "Bicester", "Banbury", "Aylesbury", "High Wycombe", "Thame", "Wallingford"];
const additionalAreas = [
  "Princes Risborough", "Chinnor", "Watlington", "Brackley", "Marlow",
  "Henley-on-Thames", "Beaconsfield", "Wheatley", "Chalgrove", "Oakley",
  "Stone", "Holton", "Longwick", "Radnage", "Bledlow", "Stokenchurch",
  "Aston Rowant", "Buckingham", "Chesterton", "Saint Albans", "Westcott",
  "Henton", "Stadhampton",
];

export default function AreasSection() {
  return (
    <section className="section-padding bg-navy-deep relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            Areas We Cover
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Serving Oxfordshire{" "}
            <span className="text-gradient-steel">& Buckinghamshire.</span>
          </h2>
          <p className="text-slate-text text-base max-w-xl mx-auto">
            Based in Arncott, we cover a wide area across both counties. If you're not sure if we cover your area, just give us a call.
          </p>
        </motion.div>

        {/* Primary areas */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
        >
          {primaryAreas.map((area) => (
            <div key={area} className="accent-card p-3 flex items-center gap-2">
              <FiMapPin className="text-yellow shrink-0 text-sm" />
              <span className="text-white font-semibold text-sm">{area}</span>
            </div>
          ))}
        </motion.div>

        {/* Additional areas */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-widest uppercase mb-4">
            Also covering
          </p>
          <div className="flex flex-wrap gap-2">
            {additionalAreas.map((area) => (
              <span key={area} className="bg-navy-mid text-slate-text text-xs px-3 py-1 rounded-lg border border-white/6">
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
