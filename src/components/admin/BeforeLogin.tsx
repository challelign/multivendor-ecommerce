"use client";

import React from "react";
import { ShoppingBag, ShieldCheck } from "lucide-react";

/**
 * BeforeLogin Component
 *
 * Provides a premium welcome experience on the login page.
 * Replaces default branding with the custom Agrado Marketplace identity.
 */
export const BeforeLogin: React.FC = () => {
  return (
    <div className="login-welcome-wrapper">
      {/* <div className="logo-container">
        <div className="logo-icon">
          <ShoppingBag size={32} />
          <div className="icon-glow"></div>
        </div>
        <div className="logo-text">
          <span className="brand">HULUBEDEJE</span>
          <span className="subtitle">MARKETPLACE</span>
        </div>
      </div> */}

      <div className="welcome-text">
        <h2>Seller Hub Login</h2>
        <p>
          Access your dashboard to manage listings, track sales, and connect
          with buyers across Ethiopia.
        </p>
      </div>

      <div className="trust-badges">
        <div className="badge">
          <ShieldCheck size={14} />
          <span>Secure Authentication</span>
        </div>
      </div>

      <style jsx>{`
        .login-welcome-wrapper {
          margin-bottom: 40px;
          text-align: center;
          animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .logo-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .logo-icon {
          position: relative;
          width: 72px;
          height: 72px;
          background: #0f172a;
          color: white;
          display: grid;
          place-items: center;
          border-radius: 22px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          z-index: 1;
        }

        .icon-glow {
          position: absolute;
          inset: -10px;
          background: linear-gradient(135deg, #8b5cf6, #3b82f6);
          filter: blur(20px);
          opacity: 0.3;
          z-index: -1;
          border-radius: 50%;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .brand {
          font-size: 28px;
          font-weight: 900;
          letter-spacing: 4px;
          color: #0f172a;
          line-height: 1;
        }

        .subtitle {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          color: #94a3b8;
          margin-top: 4px;
        }

        .welcome-text h2 {
          font-size: 20px;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .welcome-text p {
          font-size: 14px;
          color: #64748b;
          line-height: 1.6;
          max-width: 320px;
          margin: 0 auto;
        }

        .trust-badges {
          display: flex;
          justify-content: center;
          margin-top: 24px;
        }

        .badge {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #f1f5f9;
          color: #64748b;
          font-size: 10px;
          font-weight: 800;
          padding: 6px 12px;
          border-radius: 100px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
      `}</style>
    </div>
  );
};

export default BeforeLogin;
