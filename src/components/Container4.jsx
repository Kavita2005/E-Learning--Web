import React from "react";

const posts = [
  {
    tag: "Design",
    tagColor: "#f093fb",
    title: "Building Accessible UIs",
    excerpt: "Learn how to make your interfaces usable for everyone, regardless of ability.",
    time: "5 min read",
    avatar: "A",
    avatarBg: "linear-gradient(135deg,#f093fb,#f5576c)",
  },
  {
    tag: "Engineering",
    tagColor: "#4facfe",
    title: "Scalable React Architecture",
    excerpt: "Patterns and practices that keep large codebases maintainable as they grow.",
    time: "8 min read",
    avatar: "B",
    avatarBg: "linear-gradient(135deg,#4facfe,#00f2fe)",
  },
  {
    tag: "Mobile",
    tagColor: "#43e97b",
    title: "React Native Performance Tips",
    excerpt: "Squeeze every millisecond out of your mobile app for a silky-smooth experience.",
    time: "6 min read",
    avatar: "C",
    avatarBg: "linear-gradient(135deg,#43e97b,#38f9d7)",
  },
];

export default function Container4() {
  return (
    <div className="container-card anim-fade delay-3">
      <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">Container 4</p>
      <h3 className="text-lg font-bold text-gray-800 mb-4">Latest Articles</h3>

      <div className="space-y-4">
        {posts.map((p, i) => (
          <div
            key={i}
            className="flex gap-3 p-3 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer group"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
              style={{ background: p.avatarBg }}
            >
              {p.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="badge"
                  style={{ background: p.tagColor + "20", color: p.tagColor }}
                >
                  {p.tag}
                </span>
                <span className="text-xs text-gray-400">{p.time}</span>
              </div>
              <p className="text-sm font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors leading-snug">
                {p.title}
              </p>
              <p className="text-xs text-gray-400 mt-0.5 truncate">{p.excerpt}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2.5 rounded-xl text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors">
        View All Articles →
      </button>
    </div>
  );
}
