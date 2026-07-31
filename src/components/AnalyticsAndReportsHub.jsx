import React, { useState } from 'react';
import Icon from './Icon.jsx';
import AnalyticsDashboard from './AnalyticsDashboard.jsx';
import Reports from './Reports.jsx';
import AIDemandPrediction from './AIDemandPrediction.jsx';

export default function AnalyticsAndReportsHub({ triggerToast, triggerCreateWithMed, initialTab = "analytics" }) {
  const [activeTab, setActiveTab] = useState(initialTab === "reports" ? "reports" : "analytics");
  const [timeframe, setTimeframe] = useState("30days");

  const handleExportData = () => {
    triggerToast("Analytics Exported", `Full analytics summary & audit ledger exported as PDF.`, "success");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Sleek Master Header Banner with Sub-Nav Tabs & Export Controls */}
      <div className="portal-card" style={{ padding: "20px 24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>📊</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Analytics & Reports Hub</h2>
            </div>
            <p style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
              Real-Time Telematics Analytics, Medicine Consumption Trends, Valuation Audits & AI Outbreak Forecasts
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <div className="select-wrapper">
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                style={{ padding: "8px 12px", fontSize: "13px" }}
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Quarterly Analytics</option>
                <option value="annual">Annual 2026 Summary</option>
              </select>
            </div>

            <button className="btn-primary" style={{ width: "auto", padding: "8px 16px", fontSize: "13px" }} onClick={handleExportData}>
              <Icon name="download" /> Export Report PDF
            </button>
          </div>
        </div>

        {/* 3 Interactive Sub-Nav Pills */}
        <div style={{ display: "flex", gap: "10px", marginTop: "20px", borderTop: "1px solid #e2e8f0", paddingTop: "16px", flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveTab("analytics")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 20px",
              borderRadius: "10px",
              border: activeTab === "analytics" ? "none" : "1px solid #cbd5e1",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              backgroundColor: activeTab === "analytics" ? "#0284c7" : "#ffffff",
              color: activeTab === "analytics" ? "#ffffff" : "#475569",
              boxShadow: activeTab === "analytics" ? "0 4px 12px rgba(2, 132, 199, 0.25)" : "none",
              transition: "all 0.2s ease"
            }}
          >
            <Icon name="cpu" style={{ width: "16px", height: "16px" }} />
            Executive Analytics & KPIs
          </button>

          <button
            onClick={() => setActiveTab("reports")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 20px",
              borderRadius: "10px",
              border: activeTab === "reports" ? "none" : "1px solid #cbd5e1",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              backgroundColor: activeTab === "reports" ? "#0284c7" : "#ffffff",
              color: activeTab === "reports" ? "#ffffff" : "#475569",
              boxShadow: activeTab === "reports" ? "0 4px 12px rgba(2, 132, 199, 0.25)" : "none",
              transition: "all 0.2s ease"
            }}
          >
            <Icon name="folder-open" style={{ width: "16px", height: "16px" }} />
            System Audit & Reports
          </button>

          <button
            onClick={() => setActiveTab("ai-forecasts")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 20px",
              borderRadius: "10px",
              border: activeTab === "ai-forecasts" ? "none" : "1px solid #cbd5e1",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              backgroundColor: activeTab === "ai-forecasts" ? "#10b981" : "#ffffff",
              color: activeTab === "ai-forecasts" ? "#ffffff" : "#475569",
              boxShadow: activeTab === "ai-forecasts" ? "0 4px 12px rgba(16, 185, 129, 0.25)" : "none",
              transition: "all 0.2s ease"
            }}
          >
            <Icon name="activity" style={{ width: "16px", height: "16px" }} />
            🤖 AI Outbreak & Demand Forecasts
          </button>
        </div>
      </div>

      {/* Render Selected View Tab */}
      {activeTab === "analytics" && (
        <AnalyticsDashboard triggerToast={triggerToast} hideHeader={true} />
      )}

      {activeTab === "reports" && (
        <Reports triggerToast={triggerToast} hideHeader={true} />
      )}

      {activeTab === "ai-forecasts" && (
        <AIDemandPrediction triggerToast={triggerToast} triggerCreateWithMed={triggerCreateWithMed} />
      )}

    </div>
  );
}
