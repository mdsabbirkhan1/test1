import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import TopBar from './components/TopBar';
import CookieConsent from './components/CookieConsent';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`app-root ${theme}`}>
      <TopBar onToggleTheme={handleToggleTheme} theme={theme} />
      <Outlet />
      <CookieConsent />
    </div>
  );
}

export default App;
