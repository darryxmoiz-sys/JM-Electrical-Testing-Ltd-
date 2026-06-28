"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPhone, FiMail } from "react-icons/fi";

export default function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-3">
          <motion.a
            href="tel:+447852720840"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.08 }}
            className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-yellow to-yellow-dark flex items-center justify-center shadow-lg shadow-yellow/30 transition-colors"
            title="Call Us"
          >
            <FiPhone className="text-navy-deep text-xl" />
          </motion.a>
          <motion.a
            href="mailto:jamie@jmelectricalandtesting.co.uk"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.08 }}
            className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-steel to-steel-dark flex items-center justify-center shadow-lg shadow-steel/30 transition-colors"
            title="Email Us"
          >
            <FiMail className="text-white text-xl" />
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  );
}
