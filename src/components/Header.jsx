import React from "react";

export default function Header({ sidebarOpen, setSidebarOpen }) {
  return (
    <header className="site-header">
      {/* Hamburger – visible on mobile */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        <span
          className="block w-5 h-0.5 bg-gray-700 transition-all duration-300"
          style={{ transform: sidebarOpen ? "rotate(45deg) translate(4px,4px)" : "none" }}
        />
        <span
          className="block w-5 h-0.5 bg-gray-700 transition-all duration-300"
          style={{ opacity: sidebarOpen ? 0 : 1 }}
        />
        <span
          className="block w-5 h-0.5 bg-gray-700 transition-all duration-300"
          style={{ transform: sidebarOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }}
        />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2 flex-1">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm"
          style={{ background: "linear-gradient(135deg,#5b6ef5,#3640d0)" }}
        >
          SC
        </div>
        <div className="leading-tight">
          <div className="font-bold text-base text-gray-900 tracking-tight" style={{ fontFamily: "'Playfair Display',serif" }}>
            SCIQUS
          </div>
          <div className="text-xs text-gray-400 font-medium -mt-0.5">Innovation At Core</div>
        </div>
      </div>

      {/* Nav links – desktop */}
      <nav className="hidden md:flex items-center gap-1">
        {["Home","Features","Products","Blog","Contact"].map((item) => (
          <a
            key={item}
            href="#"
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <div className="flex items-center gap-3 ml-4">
        <button className="hidden sm:block btn-outline text-sm py-2 px-4" style={{ padding: "8px 18px", fontSize: "13px" }}>
          Log In
        </button>
        <button className="btn-primary" style={{ padding: "8px 18px", fontSize: "13px" }}>
          Get Started
        </button>
      </div>
    </header>
  );
}
