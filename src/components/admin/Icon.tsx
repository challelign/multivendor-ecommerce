"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";

/**
 * Custom Brand Icon for HULUBEDEJE Marketplace
 * Shown when the sidebar is collapsed and as a favicon.
 */
export const Icon: React.FC = () => {
  return (
    <div className="hulubedeje-icon">
      <ShoppingBag size={20} />
      <style jsx>{`
        .hulubedeje-icon {
          background: #0f172a;
          color: white;
          width: 20px;
          height: 20px;
          display: grid;
          padding-right: 20px;
          place-items: center;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Icon;
