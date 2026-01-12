import React, { useState, useEffect } from 'react';
import { apiFetch } from '../services/apiClient';
import './BannerSlider.css';

export default function BannerSlider() {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch('/banners?status=active');
        setBanners(data || []);
      } catch (err) {
        console.error('Error loading banners:', err);
      }
    })();
  }, []);

  if (!banners || banners.length === 0) {
    return (
      <div className="banner-slider">
        <div className="banner-bottom">
          <div className="banner-main">
            <img
              src="/images/banner-default.png"
              alt="Default Banner"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  const getBannerImageUrl = (banner) => {
    if (!banner || !banner.duong_dan) return '/images/default.jpg';
    
    let imagePath = banner.duong_dan;
    
    if (imagePath.startsWith('http') || imagePath.startsWith('data:')) {
      return imagePath;
    }
    
    const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
    const baseUrl = apiBase.replace('/api', '');
    const cleanPath = imagePath.replace(/^\/+/, '/');
    
    return baseUrl + cleanPath;
  };

  const bannerLeft = banners[0];
  const bannerRight = banners.length > 1 ? banners[1] : null;

  return (
    <div className="banner-slider">
      <div className="banner-left">
        <div className="banner-main">
          <a href={bannerLeft.link || '#'} title={bannerLeft.tieu_de} style={{ display: 'block', width: '100%', height: '100%' }}>
            <img
              src={getBannerImageUrl(bannerLeft)}
              alt={bannerLeft.tieu_de}
              loading="lazy"
              onError={(e) => {
                e.target.src = '/images/default.jpg';
              }}
            />
          </a>
        </div>
      </div>

      {bannerRight && (
        <div className="banner-right">
          <div className="banner-main">
            <a href={bannerRight.link || '#'} title={bannerRight.tieu_de} style={{ display: 'block', width: '100%', height: '100%' }}>
              <img
                src={getBannerImageUrl(bannerRight)}
                alt={bannerRight.tieu_de}
                loading="lazy"
                onError={(e) => {
                  e.target.src = '/images/default.jpg';
                }}
              />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
