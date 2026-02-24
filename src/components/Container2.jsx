import React from "react";

const stats = [
  { label: "Projects", value: "200+", color: "#5b6ef5" },
  { label: "Clients",  value: "50+",  color: "#ff6b6b" },
  { label: "Awards",   value: "12",   color: "#ffd93d" },
];

export default function Container2() {
  return (
    <div className="container-card anim-fade delay-1 flex flex-col gap-5">
      <div>
        <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">Container 2</p>
        <h3
          className="text-2xl font-bold text-gray-900 leading-tight"
          style={{ fontFamily: "'Playfair Display',serif" }}
        >
          About SCIQUS
        </h3>
      </div>

      <p className="text-gray-500 text-sm leading-relaxed">
        SCIQUS is a technology-first company driving innovation across web, mobile, and cloud platforms.
        We believe great software is a blend of elegant engineering and thoughtful design — and we prove it every day.
      </p>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-4 text-center"
            style={{ background: s.color + "12" }}
          >
            <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Feature list */}
      <ul className="space-y-2">
        {["Responsive by default","Accessible & inclusive","Blazing fast performance"].map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
            <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
