import React, { useState, useEffect } from "react";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookieConsent")) {
      setTimeout(() => setVisible(true), 1000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookieConsent", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-0 w-full flex justify-center z-50">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg px-6 py-4 flex items-center gap-4 max-w-xl w-full mx-4">
        <i className="fas fa-cookie-bite text-yellow-500 text-2xl"></i>
        <span className="flex-1 text-gray-700 dark:text-gray-200">
          This website uses cookies to enhance the user experience. By continuing, you agree to our use of cookies.
        </span>
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          onClick={accept}
        >
          Accept
        </button>
      </div>
    </div>
  );
}

export default CookieConsent;