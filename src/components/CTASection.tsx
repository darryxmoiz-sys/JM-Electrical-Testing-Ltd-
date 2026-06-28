"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiPhone, FiMail } from "react-icons/fi";

export default function CTASection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="blob w-[500px] h-[500px] bg-yellow/5 -bottom-20 left-1/2 -translate-x-1/2 animate-blob-drift" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
            Ready to get started?{" "}
            <span className="text-gradient">We're always happy to help.</span>
          </h2>
          <p className="text-slate-text text-lg mb-10 leading-relaxed">
            Free no-obligation quotes across Oxfordshire and Buckinghamshire. Call, email, or fill in our contact form — we aim to reply the same day.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base">
              Request a Free Quote <FiArrowRight />
            </Link>
            <a href="tel:+447852720840" className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base">
              <FiPhone /> 07852 720840
            </a>
            <a href="mailto:jamie@jmelectricalandtesting.co.uk" className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base">
              <FiMail /> Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
