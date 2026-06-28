"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiPhone, FiCheckCircle } from "react-icons/fi";

const bulletPoints = [
  "NICEIC Registered",
  "12+ Years Experience",
  "Free No-Obligation Quotes",
  "Oxfordshire & Buckinghamshire",
];

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center hero-mesh-bg grid-overlay overflow-hidden pt-16">
      {/* Blobs */}
      <div className="blob w-[500px] h-[500px] bg-steel/20 -top-20 -left-28 animate-blob-drift" />
      <div className="blob w-[400px] h-[400px] bg-yellow/8 bottom-0 right-0 animate-blob-drift-slow" />
      <div className="blob w-[260px] h-[260px] bg-steel/15 top-1/2 right-1/4 animate-blob-drift" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 pill-badge px-4 py-1.5 rounded-full text-xs font-accent font-medium tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-yellow inline-block" />
            NICEIC Registered Contractor
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-5xl sm:text-6xl lg:text-6xl text-white leading-[1.1] mb-6"
          >
            Electrical work{" "}
            <span className="text-gradient">done properly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-text leading-relaxed mb-8 max-w-lg"
          >
            JM Electrical & Testing Ltd — NICEIC registered with 12+ years of domestic and commercial electrical experience across Oxfordshire and Buckinghamshire. Always happy to help.
          </motion.p>

          {/* Bullets */}
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-10"
          >
            {bulletPoints.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-slate-text">
                <FiCheckCircle className="text-yellow shrink-0" />
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/contact" className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base">
              Get a Free Quote <FiArrowRight />
            </Link>
            <a href="tel:+447852720840" className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base">
              <FiPhone /> 07852 720840
            </a>
          </motion.div>
        </div>

        {/* Right — trust stats */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="hidden lg:grid grid-cols-2 gap-4"
        >
          {[
            { stat: "12+", label: "Years of Experience", sub: "Domestic & commercial" },
            { stat: "NICEIC", label: "Registered Contractor", sub: "Fully certified & insured" },
            { stat: "100%", label: "Regulation Compliant", sub: "Current UK standards" },
            { stat: "Free", label: "No-Obligation Quotes", sub: "Call or email today" },
          ].map((item, i) => (
            <div key={i} className="glass-card p-6">
              <div className="font-display font-extrabold text-3xl text-yellow mb-1">{item.stat}</div>
              <div className="stat-underline mb-3" />
              <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
              <div className="text-slate-text text-xs">{item.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
