import React from "react";

const navItems = [
  { icon: "🏠", label: "Dashboard",    active: true  },
  { icon: "📊", label: "Analytics",    active: false },
  { icon: "🛍️", label: "Products",     active: false },
  { icon: "👥", label: "Community",    active: false },
  { icon: "📝", label: "Blog",         active: false },
  { icon: "⚙️", label: "Settings",     active: false },
  { icon: "🔔", label: "Notifications",active: false },
  { icon: "💬", label: "Messages",     active: false },
];

const tags = ["React","Tailwind","UI/UX","Mobile","Responsive","Design"];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="overlay"
          onClick={onClose}
          style={{ display: open ? "block" : "none" }}
        />
      )}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        {/* Profile block */}
        <div
          className="p-5 border-b border-gray-100"
          style={{ background: "linear-gradient(135deg,#eef0ff,#f5f7ff)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold"
              style={{ background: "linear-gradient(135deg,#5b6ef5,#ff6b6b)" }}
            >
              U
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800">User Name</p>
              <p className="text-xs text-gray-400">user@sciqus.com</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Profile completion</span><span>72%</span>
            </div>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-1.5 rounded-full"
                style={{ width: "72%", background: "linear-gradient(90deg,#5b6ef5,#a78bfa)" }}
              />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Menu</p>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
                  style={{
                    background: item.active ? "linear-gradient(135deg,#eef0ff,#e8ebff)" : "transparent",
                    color: item.active ? "#5b6ef5" : "#6b7280",
                    fontWeight: item.active ? 600 : 400,
                  }}
                >
                  <span className="text-base">{item.icon}</span>
                  {item.label}
                  {item.label === "Messages" && (
                    <span
                      className="ml-auto text-xs font-bold text-white rounded-full w-5 h-5 flex items-center justify-center"
                      style={{ background: "#ff6b6b" }}
                    >
                      3
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Tags */}
        <div className="px-4 pb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Topics</p>
          <div className="flex flex-wrap gap-2 px-2">
            {tags.map((t) => (
              <span
                key={t}
                className="badge text-indigo-600 cursor-pointer hover:bg-indigo-100 transition-colors"
                style={{ background: "#eef0ff" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer block */}
        <div className="mx-4 mb-4 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg,#5b6ef5,#3640d0)" }}>
          <p className="text-white font-bold text-sm mb-1">Upgrade Pro</p>
          <p className="text-indigo-200 text-xs mb-3">Unlock all features and premium content</p>
          <button
            className="w-full py-2 rounded-xl text-sm font-bold text-indigo-600 bg-white transition-all hover:shadow-md"
          >
            Upgrade Now
          </button>
        </div>
      </aside>
    </>
  );
}
