"use client";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Sarah T.",
    location: "Oxford",
    rating: 5,
    text: "Jamie was fantastic — professional, tidy and explained everything clearly. The new consumer unit and sockets look great. Will definitely use again.",
  },
  {
    name: "Mark H.",
    location: "Bicester",
    rating: 5,
    text: "Had our kitchen fully rewired as part of a renovation with Holloway Kitchens. Excellent communication throughout, everything tested and certified on the day.",
  },
  {
    name: "Donna W.",
    location: "Aylesbury",
    rating: 5,
    text: "Got our Hypervolt EV charger fitted — really clean installation, no mess left behind. Highly professional and reasonably priced.",
  },
  {
    name: "James R.",
    location: "Thame",
    rating: 5,
    text: "EICR done on our rental property. Jamie found a couple of issues, sorted them the same day and we had the certificate by end of the afternoon. Superb.",
  },
  {
    name: "Laura P.",
    location: "Banbury",
    rating: 5,
    text: "Full house rewire completed with minimal disruption. Jamie and the team were friendly, professional and left everything spotless. Highly recommend.",
  },
  {
    name: "Chris N.",
    location: "Didcot",
    rating: 5,
    text: "Smart lighting system installed throughout. Wireless, no chasing, brilliant result. Exactly what we wanted. The wireless switching is a game changer.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="section-padding bg-navy-deep relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-yellow text-xs font-accent font-medium tracking-[0.18em] uppercase mb-3">
            Customer Reviews
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            What our customers{" "}
            <span className="text-gradient">say about us.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              className="glass-card p-6"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <FaStar key={j} className="text-yellow text-sm" />
                ))}
              </div>
              <p className="text-slate-text text-sm leading-relaxed mb-5 italic">&ldquo;{r.text}&rdquo;</p>
              <div className="border-t border-white/8 pt-4">
                <div className="font-semibold text-white text-sm">{r.name}</div>
                <div className="text-slate-text text-xs">{r.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
