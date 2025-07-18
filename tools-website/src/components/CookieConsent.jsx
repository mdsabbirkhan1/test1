import React, { useState, useEffect } from 'react';

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) setVisible(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <div className="cookie-consent">
      <div className="cookie-message">
        This website uses cookies to enhance the user experience.{' '}
        <button onClick={acceptCookies}>Accept</button>
      </div>
    </div>
  );
}

export default CookieConsent;