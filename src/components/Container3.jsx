import React, { useState } from "react";

const items = [
  { emoji: "🎨", title: "UI Design",     desc: "Pixel-perfect interfaces",        color: "#f093fb" },
  { emoji: "⚙️",  title: "Engineering",   desc: "Scalable backend systems",        color: "#4facfe" },
  { emoji: "📱", title: "Mobile First",  desc: "iOS & Android ready",             color: "#43e97b" },
  { emoji: "🔒", title: "Secure & Safe", desc: "Enterprise-grade security",       color: "#fa709a" },
  { emoji: "☁️", title: "Cloud Native",  desc: "Deploy anywhere, scale anytime",  color: "#ffd93d" },
];

export default function Container3() {
  const [index, setIndex] = useState(0);
  const visible = 3;

  const canPrev = index > 0;
  const canNext = index + visible < items.length;

  return (
    <div className="container-card anim-fade delay-2">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">Container 3</p>
          <h3 className="text-lg font-bold text-gray-800">Our Services</h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={!canPrev}
            className="w-9 h-9 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-indigo-400 hover:text-indigo-500 transition-all disabled:opacity-30"
          >
            ‹
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(items.length - visible, i + 1))}
            disabled={!canNext}
            className="w-9 h-9 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-indigo-400 hover:text-indigo-500 transition-all disabled:opacity-30"
          >
            ›
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-3 transition-transform duration-500"
          style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-2xl p-4 text-center cursor-pointer hover:scale-105 transition-transform"
              style={{
                width: `calc(${100 / visible}% - 8px)`,
                background: item.color + "18",
                border: `2px solid ${item.color}30`,
              }}
            >
              <div className="text-3xl mb-2">{item.emoji}</div>
              <p className="text-sm font-bold text-gray-700">{item.title}</p>
              <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5 justify-center mt-4">
        {Array.from({ length: items.length - visible + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="rounded-full transition-all"
            style={{
              width: i === index ? 16 : 6,
              height: 6,
              background: i === index ? "#5b6ef5" : "#d1d5db",
            }}
          />
        ))}
      </div>
    </div>
  );
}
