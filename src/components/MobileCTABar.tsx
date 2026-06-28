"use client";
import { FiPhone, FiMail } from "react-icons/fi";

export default function MobileCTABar() {
  return (
    <div className="mobile-cta-bar">
      <a
        href="tel:+447852720840"
        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-yellow to-yellow-dark text-navy-deep font-bold text-base py-4"
      >
        <FiPhone /> Call Now
      </a>
      <a
        href="mailto:jamie@jmelectricalandtesting.co.uk"
        className="flex-1 flex items-center justify-center gap-2 bg-steel text-white font-bold text-base py-4"
      >
        <FiMail /> Email Us
      </a>
    </div>
  );
}
