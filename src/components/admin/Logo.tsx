"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";

/**
 * Custom Brand Logo for HULUBEDEJE Marketplace
 * Shown at the top of the sidebar and on login page.
 */
export const Logo: React.FC = () => {
  return (
    <div className="hulubedeje-logo">
      <div className="logo-box">
        <ShoppingBag size={18} />
      </div>
      <span className="logo-text">HULUBEDEJE</span>
      <style jsx>{`
        .hulubedeje-logo {
          display: flex;
          align-items: center;
          gap: 32px;
          height: 30px;
          overflow: visible;
        }
        .logo-box {
          background: #0f172a;
          color: white;
          width: 20px;
          height: 20px;
          display: grid;
          border-radius: 4px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          flex-shrink: 0;
        }
        .logo-text {
          font-weight: 900;
          letter-spacing: 1.5px;
          font-size: 16px;
          color: #0f172a;
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
};

export default Logo;
