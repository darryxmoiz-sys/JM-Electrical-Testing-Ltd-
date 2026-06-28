"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FiPhone, FiMail, FiMapPin, FiSend } from "react-icons/fi";

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    // Wire up to your preferred form handler (Formspree, EmailJS, etc.)
    setSent(true);
  };

  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="blob w-80 h-80 bg-yellow/6 top-0 right-0 animate-blob-drift-slow" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
              Contact Details
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-6">
              Get in touch.{" "}
              <span className="text-gradient">We're always happy to help.</span>
            </h2>
            <p className="text-slate-text text-base leading-relaxed mb-8">
              For a free no-obligation quote or to discuss your project, get in touch. We aim to get back to every enquiry the same day.
            </p>

            <div className="space-y-5">
              <a href="tel:+447852720840" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-yellow/10 border border-yellow/25 flex items-center justify-center shrink-0 group-hover:bg-yellow/20 transition-colors">
                  <FiPhone className="text-yellow text-lg" />
                </div>
                <div>
                  <div className="text-slate-text text-xs mb-0.5">Phone</div>
                  <div className="text-white font-semibold text-lg group-hover:text-yellow transition-colors">07852 720840</div>
                </div>
              </a>
              <a href="mailto:jamie@jmelectricalandtesting.co.uk" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-steel/10 border border-steel/25 flex items-center justify-center shrink-0 group-hover:bg-steel/20 transition-colors">
                  <FiMail className="text-steel-light text-lg" />
                </div>
                <div>
                  <div className="text-slate-text text-xs mb-0.5">Email</div>
                  <div className="text-white font-semibold text-sm group-hover:text-steel-light transition-colors break-all">jamie@jmelectricalandtesting.co.uk</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow/10 border border-yellow/25 flex items-center justify-center shrink-0">
                  <FiMapPin className="text-yellow text-lg" />
                </div>
                <div>
                  <div className="text-slate-text text-xs mb-0.5">Based In</div>
                  <div className="text-white font-semibold">Arncott, Oxfordshire</div>
                  <div className="text-slate-text text-xs">Covering Oxfordshire & Buckinghamshire</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-display font-bold text-white text-xl mb-2">Message Sent!</h3>
                <p className="text-slate-text">Thanks for getting in touch. We&apos;ll get back to you as soon as possible.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="font-display font-bold text-white text-xl mb-6">Request a Free Quote</h3>
                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "John Smith" },
                  { id: "phone", label: "Phone Number", type: "tel", placeholder: "07000 000000" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs text-slate-text font-medium mb-1.5 tracking-wide">{f.label}</label>
                    <input
                      id={f.id}
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      className="w-full bg-navy-mid border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-slate-text/50 focus:outline-none focus:border-yellow/50 transition-colors"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="service" className="block text-xs text-slate-text font-medium mb-1.5 tracking-wide">Service Required</label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-navy-mid border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-yellow/50 transition-colors"
                  >
                    <option value="">Select a service…</option>
                    <option>Domestic Electrical</option>
                    <option>Consumer Unit Upgrade</option>
                    <option>EV Charger Installation</option>
                    <option>Kitchen Electrical</option>
                    <option>Testing & Inspection (EICR)</option>
                    <option>Commercial Electrical</option>
                    <option>Smart Home</option>
                    <option>Other / Not Sure</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs text-slate-text font-medium mb-1.5 tracking-wide">Tell us about your project</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Brief description of what you need…"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-navy-mid border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-slate-text/50 focus:outline-none focus:border-yellow/50 transition-colors resize-none"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full btn-glow flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm mt-2"
                >
                  <FiSend /> Send Enquiry
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
