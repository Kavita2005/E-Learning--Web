import React, { useState } from "react";

export default function Container5() {
  const [activeBtn, setActiveBtn] = useState(null);
  const [count, setCount] = useState({ a: 0, b: 0 });
  const [notify, setNotify] = useState("");

  const handleA = () => {
    setActiveBtn("A");
    setCount((c) => ({ ...c, a: c.a + 1 }));
    setNotify("✅ Button A clicked! Action triggered.");
    setTimeout(() => setNotify(""), 2500);
  };
  const handleB = () => {
    setActiveBtn("B");
    setCount((c) => ({ ...c, b: c.b + 1 }));
    setNotify("⚡ Button B activated! Processing...");
    setTimeout(() => setNotify(""), 2500);
  };

  return (
    <div className="container-card anim-fade delay-4">
      <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">Container 5</p>
      <h3 className="text-lg font-bold text-gray-800 mb-2">Interactive Actions</h3>
      <p className="text-sm text-gray-400 mb-6">Click the buttons below to trigger interactions</p>

      {/* Big button pair */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={handleA}
          className="flex-1 py-5 rounded-2xl font-bold text-lg text-white transition-all active:scale-95"
          style={{
            background: activeBtn === "A"
              ? "linear-gradient(135deg,#667eea,#764ba2)"
              : "linear-gradient(135deg,#5b6ef5,#3640d0)",
            boxShadow: activeBtn === "A"
              ? "0 8px 30px rgba(91,110,245,.5)"
              : "0 4px 16px rgba(91,110,245,.3)",
            transform: activeBtn === "A" ? "scale(1.02)" : "scale(1)",
          }}
        >
          <div className="text-2xl mb-1">🚀</div>
          Button A
          {count.a > 0 && (
            <div
              className="text-xs font-normal mt-1 opacity-80"
            >
              clicked {count.a}×
            </div>
          )}
        </button>

        <button
          onClick={handleB}
          className="flex-1 py-5 rounded-2xl font-bold text-lg text-white transition-all active:scale-95"
          style={{
            background: activeBtn === "B"
              ? "linear-gradient(135deg,#f093fb,#f5576c)"
              : "linear-gradient(135deg,#ff6b6b,#ee5a24)",
            boxShadow: activeBtn === "B"
              ? "0 8px 30px rgba(255,107,107,.5)"
              : "0 4px 16px rgba(255,107,107,.3)",
            transform: activeBtn === "B" ? "scale(1.02)" : "scale(1)",
          }}
        >
          <div className="text-2xl mb-1">⚡</div>
          Button B
          {count.b > 0 && (
            <div className="text-xs font-normal mt-1 opacity-80">
              clicked {count.b}×
            </div>
          )}
        </button>
      </div>

      {/* Notification */}
      <div
        className="rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300"
        style={{
          background: notify ? "#eef0ff" : "#f9fafb",
          color: notify ? "#5b6ef5" : "#d1d5db",
          minHeight: 44,
        }}
      >
        {notify || "Waiting for interaction…"}
      </div>

      {/* Reset */}
      {(count.a > 0 || count.b > 0) && (
        <button
          onClick={() => { setCount({ a: 0, b: 0 }); setActiveBtn(null); }}
          className="w-full mt-3 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          Reset counts
        </button>
      )}
    </div>
  );
}
