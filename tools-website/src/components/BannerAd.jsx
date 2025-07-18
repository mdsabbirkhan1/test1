import React, { useEffect } from 'react';

function BannerAd() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=ADSTERRA_ID'; // Replace with Adsterra script
    script.async = true;
    document.getElementById('banner-ad').appendChild(script);
    return () => {
      document.getElementById('banner-ad').innerHTML = '';
    };
  }, []);
  return null;
}

export default BannerAd;