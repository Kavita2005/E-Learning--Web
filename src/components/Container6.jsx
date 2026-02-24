import React, { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Product Designer",
    text: "SCIQUS transformed how we think about design systems. Every pixel, purposeful.",
    avatar: "PS",
    bg: "linear-gradient(135deg,#f093fb,#f5576c)",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "CTO, StartupX",
    text: "Their engineering team delivered beyond expectations. Responsive, fast, and beautiful.",
    avatar: "AM",
    bg: "linear-gradient(135deg,#4facfe,#00f2fe)",
    rating: 5,
  },
  {
    name: "Riya Kapoor",
    role: "Founder, UXBridge",
    text: "Working with SCIQUS felt effortless. They understand both the technical and human side.",
    avatar: "RK",
    bg: "linear-gradient(135deg,#43e97b,#38f9d7)",
    rating: 5,
  },
];

export default function Container6() {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = (next) => {
    setAnimating(true);
    setTimeout(() => {
      setIdx(next);
      setAnimating(false);
    }, 250);
  };

  useEffect(() => {
    const t = setInterval(() => go((idx + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
    // eslint-disable-next-line
  }, [idx]);

  const t = testimonials[idx];

  return (
    <div className="container-card anim-fade delay-5" style={{ background: "linear-gradient(135deg,#0f0e17,#1a1a2e)", color: "#fff" }}>
      <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "#a78bfa" }}>Container 6</p>
      <h3 className="text-lg font-bold mb-6" style={{ fontFamily: "'Playfair Display',serif" }}>What People Say</h3>

      {/* Card */}
      <div
        className="rounded-2xl p-5 mb-5 transition-all duration-300"
        style={{
          background: "rgba(255,255,255,.06)",
          border: "1px solid rgba(255,255,255,.1)",
          opacity: animating ? 0 : 1,
          transform: animating ? "translateY(10px)" : "translateY(0)",
        }}
      >
        {/* Stars */}
        <div className="flex gap-0.5 mb-3">
          {Array(t.rating).fill(0).map((_, i) => (
            <span key={i} className="text-yellow-400 text-sm">★</span>
          ))}
        </div>

        <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,.8)" }}>
          "{t.text}"
        </p>

        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
            style={{ background: t.bg }}
          >
            {t.avatar}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{t.name}</p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,.5)" }}>{t.role}</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => go((idx - 1 + testimonials.length) % testimonials.length)}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,.2)", color: "#fff" }}
          >
            ‹
          </button>
          <button
            onClick={() => go((idx + 1) % testimonials.length)}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,.2)", color: "#fff" }}
          >
            ›
          </button>
        </div>

        <div className="flex gap-1.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className="rounded-full transition-all"
              style={{
                width: i === idx ? 20 : 6,
                height: 6,
                background: i === idx ? "#a78bfa" : "rgba(255,255,255,.3)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
