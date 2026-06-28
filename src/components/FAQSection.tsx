"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    q: "Are you NICEIC registered?",
    a: "Yes — JM Electrical & Testing Ltd is NICEIC registered. All our work is certified and compliant with current UK electrical regulations.",
  },
  {
    q: "What areas do you cover?",
    a: "We're based in Arncott and cover Oxfordshire and Buckinghamshire, including Oxford, Didcot, Bicester, Banbury, Aylesbury, High Wycombe, Thame, Wallingford and many surrounding towns and villages.",
  },
  {
    q: "Do you offer free quotes?",
    a: "Yes — all quotes are free and completely no-obligation. Give us a call or send an email and we'll discuss your project.",
  },
  {
    q: "How often does my property need an EICR?",
    a: "For rental properties, an EICR is legally required every 5 years. For owner-occupied homes, it's recommended every 10 years or when buying or selling a property.",
  },
  {
    q: "Which EV chargers do you install?",
    a: "We install Hypervolt and Rolec EVO chargers for both home and commercial use. All installations include a dedicated circuit, surge protection and full certification.",
  },
  {
    q: "Do you do kitchen electrical work as part of a renovation?",
    a: "Yes — we work regularly alongside kitchen fitters and renovation contractors. We can handle all the electrical aspects of a kitchen renovation, from wiring to LED lighting and premium accessories.",
  },
  {
    q: "How long does a consumer unit replacement take?",
    a: "A standard consumer unit replacement typically takes around 4–6 hours including testing and certification. We aim to complete the job in a single visit.",
  },
  {
    q: "Is all your work certified?",
    a: "Yes — every job is fully tested and certified on completion. You'll receive the relevant certificates and paperwork as required by current regulations.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-navy-deep relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            FAQ
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Common questions.{" "}
            <span className="text-gradient-steel">Honest answers.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-display font-semibold text-white text-base">{faq.q}</span>
                <FiChevronDown
                  className={`text-yellow shrink-0 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-slate-text text-sm leading-relaxed border-t border-white/6 pt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
