"use client";

import React, { useEffect, useState } from "react";
import { useAuth, useDocumentInfo } from "@payloadcms/ui";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  Eye,
  MessageCircle,
  TrendingUp,
  Info,
  Store,
  Target,
  LayoutDashboard,
  ChevronRight,
} from "lucide-react";

/**
 * TenantAnalytics Component
 *
 * High-fidelity Store Analytics Dashboard.
 * Optimized for both the Store list (collection view) and individual record views.
 */
const TenantAnalytics: React.FC = () => {
  const { id: docId } = useDocumentInfo();
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Resolve which tenant ID to use
  const t = (user?.tenants?.[0] as any)?.tenant;
  const userTenantId = typeof t === "object" ? t?.id : t;
  const resolvedTenantId = docId || userTenantId;

  useEffect(() => {
    // If we're on a list page and have no resolved ID yet, wait for user auth
    if (!resolvedTenantId) {
      if (user) setIsLoading(false); // No tenant found for this user
      return;
    }

    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/tenants/${resolvedTenantId}/stats`);
        if (!response.ok) {
          throw new Error("Failed to fetch analytics");
        }
        const stats = await response.json();
        setData(stats);
      } catch (err: any) {
        console.error("Analytics Error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [resolvedTenantId, user]);

  if (isLoading) {
    return (
      <div className="analytics-loading-container">
        <div className="analytics-shimmer">
          <div className="shimmer-card"></div>
          <div className="shimmer-card"></div>
          <div className="shimmer-chart"></div>
        </div>
        <style jsx>{`
          .analytics-loading-container {
            margin-top: 40px;
            padding: 40px;
            background: #f8fafc;
            border-radius: 32px;
            border: 2px dashed #e2e8f0;
          }
          .analytics-shimmer {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 24px;
          }
          .shimmer-card {
            height: 160px;
            background: linear-gradient(
              90deg,
              #f1f5f9 25%,
              #f8fafc 50%,
              #f1f5f9 75%
            );
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
            border-radius: 20px;
          }
          .shimmer-chart {
            grid-column: 1 / -1;
            height: 300px;
            background: linear-gradient(
              90deg,
              #f1f5f9 25%,
              #f8fafc 50%,
              #f1f5f9 75%
            );
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
            border-radius: 24px;
          }
          @keyframes shimmer {
            0% {
              background-position: 200% 0;
            }
            100% {
              background-position: -200% 0;
            }
          }
        `}</style>
      </div>
    );
  }

  if (error || (!resolvedTenantId && user)) {
    return (
      <div className="analytics-empty-state">
        <div className="icon-box">
          <Info size={24} />
        </div>
        <h3>No Store Found</h3>
        <p>You need an active store to view performance analytics.</p>
        <style jsx>{`
          .analytics-empty-state {
            margin-top: 40px;
            padding: 60px;
            background: #fff;
            border-radius: 32px;
            border: 1px solid #f1f5f9;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.02);
          }
          .icon-box {
            display: inline-flex;
            padding: 16px;
            background: #f8fafc;
            border-radius: 20px;
            color: #94a3b8;
            margin-bottom: 16px;
          }
          h3 {
            font-weight: 800;
            color: #1e293b;
            margin-bottom: 8px;
          }
          p {
            color: #64748b;
            font-size: 14px;
          }
        `}</style>
      </div>
    );
  }

  if (!data) return null;

  const chartData =
    data.productStats?.map((p: any) => ({
      name: p.name.length > 20 ? p.name.substring(0, 20) + "..." : p.name,
      views: p.views,
      chats: p.chatClicks,
    })) || [];

  const COLORS = ["#FF4D97", "#8E59FF", "#3B82F6", "#10B981", "#F59E0B"];

  return (
    <div className="premium-analytics-dashboard">
      <header className="dashboard-header">
        <div className="title-section">
          <div className="badge">
            <LayoutDashboard size={14} /> My Dashboard
          </div>
          <h1>Store Performance Statistics</h1>
        </div>
        <div className="meta-section">
          <span className="live-pulse"></span>
          Live Data
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card views-card">
          <div className="card-top">
            <div className="card-icon">
              <Eye size={20} />
            </div>
            <div className="card-labels">
              <span className="label">Total Experience Views</span>
              <span className="growth">+12% this week</span>
            </div>
          </div>
          <div className="card-value">
            {data.totalViews?.toLocaleString() || 0}
          </div>
          <div className="card-footer">
            Individual listing reach across marketplace
          </div>
          <div className="bg-shape shadow-1"></div>
        </div>

        <div className="stat-card leads-card">
          <div className="card-top">
            <div className="card-icon">
              <MessageCircle size={20} />
            </div>
            <div className="card-labels">
              <span className="label">Direct Customer Leads</span>
              <span className="growth">High Engagement</span>
            </div>
          </div>
          <div className="card-value">
            {data.totalChatClicks?.toLocaleString() || 0}
          </div>
          <div className="card-footer">
            Total "Chat with Seller" interactions
          </div>
          <div className="bg-shape shadow-2"></div>
        </div>

        <div className="stat-card dark-card">
          <div className="health-header">
            <Target size={16} color="#6366f1" />
            <span>Store Health</span>
          </div>
          <div className="health-content">
            <div className="health-stat">
              <h3>{data.productCount}</h3>
              <p>Live Listings</p>
            </div>
            <div className="health-bar">
              <div className="fill" style={{ width: "65%" }}></div>
            </div>
          </div>
          <button className="upgrade-btn">
            Boost Visibility <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="chart-container">
          <div className="chart-header">
            <h3>Listing Performance Comparison</h3>
            <p className="chart-subtitle text-slate-400">
              Comparing views against actual customer inquiries
            </p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
                barGap={10}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#64748b", fontWeight: 600 }}
                  angle={-10}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(241, 245, 249, 0.5)" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar
                  dataKey="views"
                  name="Views"
                  radius={[6, 6, 0, 0]}
                  barSize={24}
                >
                  {chartData.map((entry: any, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
                <Bar
                  dataKey="chats"
                  name="Chats"
                  fill="#0f172a"
                  radius={[6, 6, 0, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {data.productCount === 0 && (
        <div className="no-products">
          <Store size={40} opacity={0.3} />
          <p>
            You haven't posted any products yet. Analytics will appear once you
            have active listings.
          </p>
        </div>
      )}

      <style jsx>{`
        .premium-analytics-dashboard {
          font-family:
            -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          margin-top: 48px;
          margin-bottom: 48px;
          margin-left: 48px;
          margin-right: 48px;
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-left: 4px;
        }
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #f1f5f9;
          color: #64748b;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 100px;
          margin-bottom: 12px;
        }
        h1 {
          font-size: 32px;
          font-weight: 900;
          color: #0f172a;
          letter-spacing: -1px;
          margin: 0;
        }
        .meta-section {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ecfdf5;
          color: #059669;
          font-size: 11px;
          font-weight: 700;
          padding: 8px 16px;
          border-radius: 100px;
        }
        .live-pulse {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          animation: pulse 1s infinite alternate;
        }
        @keyframes pulse {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0.5;
            transform: scale(1.3);
          }
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 40px;
        }

        .stat-card {
          position: relative;
          padding: 32px;
          background: white;
          border-radius: 32px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.03);
          overflow: hidden;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.06);
        }

        .card-top {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 16px;
        }
        .card-icon {
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: #f8fafc;
          color: #0f172a;
        }
        .card-labels {
          display: flex;
          flex-direction: column;
        }
        .label {
          font-size: 12px;
          font-weight: 700;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .growth {
          font-size: 11px;
          font-weight: 700;
          color: #10b981;
          margin-top: 2px;
        }
        .card-value {
          font-size: 56px;
          font-weight: 900;
          color: #0f172a;
          letter-spacing: -2px;
        }
        .card-footer {
          font-size: 11px;
          color: #94a3b8;
          font-weight: 500;
          margin-top: 12px;
        }

        .bg-shape {
          position: absolute;
          bottom: -20px;
          right: -20px;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          opacity: 0.1;
        }
        .shadow-1 {
          background: radial-gradient(circle, #ff0080 0%, transparent 70%);
        }
        .shadow-2 {
          background: radial-gradient(circle, #0070f3 0%, transparent 70%);
        }

        .dark-card {
          background: #0f172a;
          border: none;
        }
        .health-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 24px;
        }
        .health-header span {
          color: #f1f5f9;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .health-stat h3 {
          color: white;
          font-size: 40px;
          font-weight: 900;
          margin: 0;
        }
        .health-stat p {
          color: #94a3b8;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 16px;
        }
        .health-bar {
          height: 8px;
          background: #1e293b;
          border-radius: 10px;
          margin-bottom: 32px;
          position: relative;
        }
        .health-bar .fill {
          height: 100%;
          background: #6366f1;
          border-radius: 10px;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }
        .upgrade-btn {
          width: 100%;
          padding: 14px;
          background: #1e293b;
          border: 1px solid #334155;
          color: white;
          border-radius: 16px;
          font-size: 11px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.2s;
        }
        .upgrade-btn:hover {
          background: #334155;
        }

        .chart-container {
          background: white;
          padding: 40px;
          border-radius: 40px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.02);
        }
        .chart-header {
          margin-bottom: 40px;
        }
        .chart-header h3 {
          font-size: 20px;
          font-weight: 900;
          color: #0f172a;
          margin-bottom: 8px;
        }
        .chart-subtitle {
          font-size: 13px;
          font-weight: 500;
          color: #94a3b8;
        }

        .no-products {
          padding: 80px;
          text-align: center;
          color: #94a3b8;
          background: #f8fafc;
          border-radius: 40px;
        }
        .no-products p {
          max-width: 300px;
          margin: 24px auto 0;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
};

export default TenantAnalytics;
