"use client";
import React, { useState } from "react";

export const HeaderBanner: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="admin-header-banner">
      <div className="banner-content">
        <div className="banner-left">
          <p>
            Welcome to <strong>MyBrand CMS</strong> — Manage your content with
            confidence.
          </p>
        </div>

        <button
          className="close-btn"
          onClick={() => setVisible(false)}
          aria-label="Close banner"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default HeaderBanner;
