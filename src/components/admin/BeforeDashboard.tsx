"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@payloadcms/ui";
import Link from "next/link";
import {
  Plus,
  ArrowRight,
  Zap,
  ShieldCheck,
  TrendingUp,
  Store,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= Skeleton ================= */
const DashboardSkeleton = () => (
  <div className="pd-skeleton-container">
    <div className="pd-skeleton-hero">
      <div className="pd-skeleton-line pd-w-48"></div>
      <div className="pd-skeleton-line pd-w-64 pd-h-16"></div>
      <div className="pd-skeleton-line pd-w-1/2"></div>
    </div>
    <div className="pd-skeleton-grid">
      <div className="pd-skeleton-card"></div>
      <div className="pd-skeleton-card"></div>
    </div>
  </div>
);

/* ================= Main ================= */
// D:\projects\2025\multivendor-ecommerce\src\app\(payload)\custom.scss
export const BeforeDashboard = () => {
  const { user } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (user) {
      const t = setTimeout(() => setIsReady(true), 200);
      return () => clearTimeout(t);
    }
  }, [user]);

  if (!user || !isReady) return <DashboardSkeleton />;

  const firstName = user?.username || user?.email?.split("@")[0] || "Seller";
  const verificationLevel = (user?.verificationLevel as string) || "BRONZE";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pd-dashboard-wrapper"
      >
        <header className="pd-header">
          <div className="pd-header-content">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="pd-badge-tag"
            >
              <Sparkles size={14} />
              HULUBEDEJE Mission Control
            </motion.div>

            <h1 className="pd-title">
              Welcome back,
              <br />
              <span className="pd-highlight">{firstName}</span>
            </h1>

            <p className="pd-subtitle">
              Manage your inventory, track engagement, and scale your business
              from one central hub.
            </p>
          </div>

          <div className="pd-status-pill">
            <div className="pd-pulse-wrapper">
              <div className="pd-pulse-dot"></div>
              <div className="pd-pulse-ring"></div>
            </div>
            <div className="pd-status-text">
              <span className="pd-status-label">System Status</span>
              <span className="pd-status-value">Platform Active</span>
            </div>
          </div>
        </header>

        <div className="pd-action-grid">
          <Link
            href="/admin/collections/products/create"
            className="pd-card pd-card-primary"
          >
            <div className="pd-card-icon-box">
              <Plus size={24} />
            </div>
            <div className="pd-card-body">
              <h3>Post New Listing</h3>
              <p>Add products and reach buyers fast.</p>
            </div>
            <div className="pd-card-footer">
              Quick Action <ArrowRight size={16} />
            </div>
          </Link>

          <Link
            href="/admin/collections/tenants"
            className="pd-card pd-card-secondary"
          >
            <div className="pd-card-icon-box">
              <Store size={24} />
            </div>
            <div className="pd-card-body">
              <h3>Manage Store</h3>
              <p>Customize your storefront experience.</p>
            </div>
            <div className="pd-card-footer">
              Configure Shop <ArrowRight size={16} />
            </div>
          </Link>
        </div>

        <div className="pd-insights-grid">
          <div className="pd-insight-item">
            <div className="pd-insight-header">
              <ShieldCheck size={18} />
              <span>Verification</span>
              <span
                className={`pd-level-tag pd-level-${verificationLevel.toLowerCase()}`}
              >
                {verificationLevel}
              </span>
            </div>
            <h4>Build Trust</h4>
            <p>Verify your account to boost visibility and unlock features.</p>
          </div>

          <div className="pd-insight-item pd-insight-growth">
            <div className="pd-insight-header">
              <Zap size={18} />
              <span>Growth</span>
            </div>
            <div className="pd-growth-visual">
              <TrendingUp size={32} />
            </div>
            <h4>Boost Listings</h4>
            <p>Promote products to rank higher and reach more buyers.</p>
          </div>

          <div className="pd-insight-item">
            <div className="pd-insight-header">
              <MessageSquare size={18} />
              <span>Support</span>
            </div>
            <p>Need technical help or have a business question?</p>
            <Link href="/support" className="pd-support-link">
              Visit Help Center <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BeforeDashboard;
