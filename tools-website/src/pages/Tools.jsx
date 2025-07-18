import React, { useState } from "react";

const categories = [
  { key: "html", label: "HTML", icon: "fa-solid fa-code" },
  { key: "css", label: "CSS", icon: "fa-solid fa-paint-brush" },
  { key: "javascript", label: "JavaScript", icon: "fa-brands fa-js" },
  { key: "json", label: "JSON", icon: "fa-solid fa-database" },
];

function Tools() {
  const [active, setActive] = useState("all");

  return (
    <div className="py-10 px-4 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">All Tools</h1>
      {/* Category Tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <button
          className={`px-4 py-2 rounded-lg font-semibold border transition flex items-center gap-2 ${active === "all" ? "bg-indigo-600 text-white" : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-700"}`}
          onClick={() => setActive("all")}
        >
          <i className="fas fa-layer-group"></i> All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`px-4 py-2 rounded-lg font-semibold border transition flex items-center gap-2 ${active === cat.key ? "bg-indigo-600 text-white" : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-700"}`}
            onClick={() => setActive(cat.key)}
          >
            <i className={cat.icon}></i> {cat.label}
          </button>
        ))}
      </div>
      {/* Tools Grid Placeholder */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Tool cards will go here */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center justify-center min-h-[160px] text-gray-400">
          <i className="fas fa-toolbox text-3xl mb-2"></i>
          <span>Tools will appear here.</span>
        </div>
      </div>
    </div>
  );
}

export default Tools;