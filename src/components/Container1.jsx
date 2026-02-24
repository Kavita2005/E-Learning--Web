import React, { useState, useEffect } from "react";

const slides = [
  {
    bg: "linear-gradient(135deg,#667eea,#764ba2)",
    title: "Innovate With Us",
    sub: "Build the future of technology with SCIQUS",
    emoji: "🚀",
  },
  {
    bg: "linear-gradient(135deg,#f093fb,#f5576c)",
    title: "Creative Solutions",
    sub: "Where imagination meets engineering",
    emoji: "✨",
  },
  {
    bg: "linear-gradient(135deg,#4facfe,#00f2fe)",
    title: "Responsive Design",
    sub: "Pixel-perfect on every device",
    emoji: "📱",
  },
  {
    bg: "linear-gradient(135deg,#43e97b,#38f9d7)",
    title: "Launch Faster",
    sub: "Production-ready components at your fingertips",
    emoji: "⚡",
  },
];

export default function Container1() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 3500);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="container-card anim-fade" style={{ padding: 0, overflow: "hidden" }}>
      <div className="relative" style={{ height: 240 }}>
        {/* Track */}
        <div
          className="carousel-track absolute inset-0"
          style={{ transform: `translateX(-${current * 100}%)`, display: "flex" }}
        >
          {slides.map((s, i) => (
            <div
              key={i}
              className="carousel-slide flex flex-col items-center justify-center text-center text-white"
              style={{ background: s.bg, minWidth: "100%", height: 240, padding: 32 }}
            >
              <div className="text-5xl mb-3 anim-float">{s.emoji}</div>
              <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display',serif" }}>{s.title}</h3>
              <p className="text-white/80 text-sm">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/30 backdrop-blur text-white flex items-center justify-center hover:bg-white/50 transition-all"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/30 backdrop-blur text-white flex items-center justify-center hover:bg-white/50 transition-all"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="rounded-full transition-all"
              style={{
                width: i === current ? 20 : 8,
                height: 8,
                background: i === current ? "#fff" : "rgba(255,255,255,.5)",
              }}
            />
          ))}
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">Container 1</p>
        <p className="text-sm text-gray-500 mt-1">Auto-play image carousel with dot navigation</p>
      </div>
    </div>
  );
}
