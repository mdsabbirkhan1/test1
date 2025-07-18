import React, { useState } from "react";

function Home() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-4">
        Discover the Best <span className="text-indigo-500">Web Tools</span>
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-8 max-w-2xl">
        All your favorite HTML, CSS, JavaScript, and JSON tools in one place. Fast, beautiful, and easy to use.
      </p>
      <button
        className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition mb-8"
        onClick={() => setShowSearch(true)}
      >
        <i className="fas fa-search"></i> Search Tools
      </button>
      {/* Search Bar Pop-up */}
      {showSearch && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-900 dark:hover:text-white"
              onClick={() => setShowSearch(false)}
              aria-label="Close search"
            >
              <i className="fas fa-times"></i>
            </button>
            <input
              type="text"
              className="w-full p-3 rounded border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Search for a tool..."
              autoFocus
            />
            {/* You can add search results here */}
          </div>
        </div>
      )}
      {/* Featured Tools Placeholder */}
      <div className="mt-12 w-full max-w-4xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Featured Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tool cards will go here */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center justify-center min-h-[180px] text-gray-400">
            <i className="fas fa-tools text-4xl mb-2"></i>
            <span>Featured tools will appear here.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;