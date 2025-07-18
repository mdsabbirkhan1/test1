import React from 'react';
// import BannerAd from './BannerAd';

function TopBar({ onToggleTheme, theme }) {
  return (
    <header className="top-bar">
      <div className="top-bar-content">
        <h1 className="site-title">Tools Website</h1>
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle dark/light mode">
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </div>
      {/* <BannerAd /> */}
      <div id="banner-ad"></div>
    </header>
  );
}

export default TopBar;