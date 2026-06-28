"use client";
import { FiShield, FiAward, FiThumbsUp, FiMapPin } from "react-icons/fi";

const items = [
  { icon: FiShield, label: "NICEIC Registered", detail: "Fully certified contractor" },
  { icon: FiAward, label: "12+ Years Experience", detail: "Domestic & commercial" },
  { icon: FiThumbsUp, label: "High Quality Workmanship", detail: "Regulation compliant" },
  { icon: FiMapPin, label: "Oxfordshire & Bucks", detail: "Free no-obligation quotes" },
];

export default function TrustBar() {
  return (
    <section className="bg-navy-deep border-y border-white/6 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg shimmer-badge border border-yellow/20 flex items-center justify-center shrink-0">
                  <Icon className="text-yellow text-lg" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{item.label}</div>
                  <div className="text-slate-text text-xs">{item.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
