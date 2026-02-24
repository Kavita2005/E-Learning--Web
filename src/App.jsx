import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Container1 from "./components/Container1";
import Container2 from "./components/Container2";
import Container3 from "./components/Container3";
import Container4 from "./components/Container4";
import Container5 from "./components/Container5";
import Container6 from "./components/Container6";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div>
      <Header
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="layout-wrapper">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="main-content">
          {/* Welcome banner */}
          <div
            className="relative p-6 mb-6 overflow-hidden rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg,#5b6ef5 0%,#764ba2 100%)",
            }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 50%, white 0%, transparent 60%)",
              }}
            />

            <p className="mb-1 text-sm font-medium text-indigo-200">
              Welcome to SCIQUS
            </p>

            <h1
              className="text-3xl font-bold leading-tight text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Innovation At Core
            </h1>

            <p className="max-w-lg mt-2 text-sm text-indigo-200">
              Explore our responsive dashboard with six interactive
              containers— showcasing carousels, sliders, text blocks,
              and more.
            </p>

            <div className="flex gap-3 mt-5">
              <button className="px-5 py-2.5 rounded-xl bg-white text-indigo-600 font-bold text-sm hover:shadow-lg transition-all hover:-translate-y-0.5">
                Explore Now
              </button>

              <button
                className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white hover:bg-white/10 transition-all"
                style={{ border: "2px solid rgba(255,255,255,.4)" }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Containers grid */}
          <div className="containers-grid">
            <Container1 />
            <Container2 />
            <Container3 />
            <Container4 />
            <Container5 />
            <Container6 />
          </div>

          {/* Footer */}
          <footer className="flex flex-col items-center justify-between gap-3 pt-6 mt-10 border-t border-gray-100 sm:flex-row">
            <p className="text-xs text-gray-400">
              ©2026 SCIQUS— Innovation At Core. All rights reserved.
            </p>

            <div className="flex gap-4 text-xs text-gray-400">
              <a href="#" className="transition-colors hover:text-indigo-500">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-indigo-500">
                Terms
              </a>
              <a href="#" className="transition-colors hover:text-indigo-500">
                Contact
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}