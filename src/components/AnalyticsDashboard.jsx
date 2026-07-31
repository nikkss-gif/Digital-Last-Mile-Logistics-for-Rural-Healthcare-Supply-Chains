import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function AnalyticsDashboard({ triggerToast, hideHeader = false }) {
  const [timeframe, setTimeframe] = useState("30days");

  const consumptionData = [
    { name: "Paracetamol 500mg", total: 42500, percentage: 85, color: "#0284c7" },
    { name: "ORS Powder (21.8g)", total: 38200, percentage: 76, color: "#10b981" },
    { name: "Metformin 500mg", total: 29000, percentage: 58, color: "#8b5cf6" },
    { name: "Amoxicillin 250mg", total: 18400, percentage: 36, color: "#f59e0b" },
    { name: "Amlodipine 5mg", total: 14200, percentage: 28, color: "#ec4899" }
  ];

  const districtComparison = [
    { district: "Jaipur", stockFulfillment: "98.2%", deliverySLA: "96.4%", consumptionRatio: "48,500 units", valuation: "₹4.82 Cr" },
    { district: "Jodhpur", stockFulfillment: "95.8%", deliverySLA: "94.1%", consumptionRatio: "36,200 units", valuation: "₹3.65 Cr" },
    { district: "Udaipur", stockFulfillment: "91.5%", deliverySLA: "90.2%", consumptionRatio: "29,400 units", valuation: "₹2.98 Cr" },
    { district: "Kota", stockFulfillment: "97.1%", deliverySLA: "95.8%", consumptionRatio: "24,100 units", valuation: "₹2.41 Cr" },
    { district: "Bikaner", stockFulfillment: "93.4%", deliverySLA: "91.8%", consumptionRatio: "19,800 units", valuation: "₹1.95 Cr" }
  ];

  const monthlyTrends = [
    { month: "Jan", volume: 112000, height: 60 },
    { month: "Feb", volume: 125000, height: 68 },
    { month: "Mar", volume: 138000, height: 75 },
    { month: "Apr", volume: 142000, height: 80 },
    { month: "May", volume: 149000, height: 85 },
    { month: "Jun", volume: 152000, height: 90 },
    { month: "Jul (Est)", volume: 158000, height: 98 }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Header Banner (Rendered only when not embedded in Hub) */}
      {!hideHeader && (
        <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}>📈</span>
                <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>SwasthSetu Executive Analytics</h2>
              </div>
              <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
                Stock Trends, Delivery SLA Performance, Medicine Consumption & District Comparisons
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div className="select-wrapper">
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                >
                  <option value="7days">Last 7 Days</option>
                  <option value="30days">Last 30 Days</option>
                  <option value="90days">Quarterly Analytics</option>
                </select>
              </div>
              <button className="btn-primary" style={{ width: "auto", padding: "10px 18px" }} onClick={() => triggerToast("Report Exported", "Analytics Summary exported to PDF.", "success")}>
                <Icon name="download" /> Export Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Metric Cards Row */}
      <div className="summary-cards">
        <div className="summary-card" style={{ borderTop: "4px solid #0284c7" }}>
          <div className="card-icon total"><Icon name="pill" /></div>
          <div className="card-info">
            <span className="card-label">Total Drug Consumption</span>
            <div className="card-value" style={{ color: "#0284c7" }}>1,58,000</div>
            <span className="card-subtext success">↑ +14.2% vs previous month</span>
          </div>
        </div>

        <div className="summary-card" style={{ borderTop: "4px solid #10b981" }}>
          <div className="card-icon approved"><Icon name="truck" /></div>
          <div className="card-info">
            <span className="card-label">Delivery SLA Compliance</span>
            <div className="card-value" style={{ color: "#10b981" }}>95.8%</div>
            <span className="card-subtext success">Avg Delivery: 3.2 Hours</span>
          </div>
        </div>

        <div className="summary-card" style={{ borderTop: "4px solid #8b5cf6" }}>
          <div className="card-icon fulfilled"><Icon name="thermometer" /></div>
          <div className="card-info">
            <span className="card-label">Cold Chain Integrity</span>
            <div className="card-value" style={{ color: "#8b5cf6" }}>99.4%</div>
            <span className="card-subtext primary">Temp: 2.8°C – 4.2°C</span>
          </div>
        </div>

        <div className="summary-card" style={{ borderTop: "4px solid #f59e0b" }}>
          <div className="card-icon pending"><Icon name="alert-triangle" /></div>
          <div className="card-info">
            <span className="card-label">Outbreak Risk Index</span>
            <div className="card-value" style={{ color: "#f59e0b" }}>Low (1.2%)</div>
            <span className="card-subtext success">AI Pre-allocations active</span>
          </div>
        </div>
      </div>

      {/* Interactive Bar Chart: Monthly Stock Consumption Trends */}
      <div className="portal-card" style={{ padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
              📊 Monthly Stock Consumption & Requisition Volume (2026)
            </h3>
            <p style={{ fontSize: "12.5px", color: "#64748b", marginTop: "2px" }}>
              Statewide drug distribution trends across 33 DDW District Drug Hubs
            </p>
          </div>
          <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0284c7", fontWeight: "700" }}>
            Total 2026 Volume: 9,76,000 Packs
          </span>
        </div>

        {/* Visual Bar Chart */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: "20px", height: "180px", padding: "10px 20px", borderBottom: "2px solid #e2e8f0" }}>
          {monthlyTrends.map((bar) => (
            <div key={bar.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end" }}>
              <div style={{ fontSize: "11px", fontWeight: "700", color: "#0369a1", marginBottom: "6px" }}>
                {(bar.volume / 1000).toFixed(0)}k
              </div>
              <div
                style={{
                  width: "100%",
                  maxWidth: "48px",
                  height: `${bar.height}%`,
                  backgroundColor: bar.month.includes("Jul") ? "#10b981" : "#0284c7",
                  borderRadius: "8px 8px 0 0",
                  transition: "all 0.3s ease"
                }}
              />
              <div style={{ fontSize: "12px", fontWeight: "700", color: "#475569", marginTop: "10px" }}>
                {bar.month}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Medicine Consumption Bars & District Comparisons */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        
        {/* Medicine Consumption Chart */}
        <div className="portal-card" style={{ padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", marginBottom: "20px" }}>
            💊 Top Medicine Consumption Volume
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {consumptionData.map(item => (
              <div key={item.name}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                  <strong style={{ color: "#334155" }}>{item.name}</strong>
                  <span style={{ fontWeight: "700", color: item.color }}>{item.total.toLocaleString()} units</span>
                </div>
                <div style={{ width: "100%", height: "8px", backgroundColor: "#e2e8f0", borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{ width: `${item.percentage}%`, height: "100%", backgroundColor: item.color, borderRadius: "4px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* District Performance & Inventory Valuation */}
        <div className="portal-card" style={{ padding: 0 }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
              🗺️ District Performance & Inventory Valuation
            </h3>
          </div>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>District</th>
                  <th>Fulfillment</th>
                  <th>Delivery SLA</th>
                  <th>Valuation</th>
                </tr>
              </thead>
              <tbody>
                {districtComparison.map(d => (
                  <tr key={d.district}>
                    <td><strong style={{ fontSize: "14px", color: "#0f172a" }}>{d.district}</strong></td>
                    <td style={{ fontSize: "13px", color: "#047857", fontWeight: "bold" }}>{d.stockFulfillment}</td>
                    <td style={{ fontSize: "13px", color: "#0284c7", fontWeight: "bold" }}>{d.deliverySLA}</td>
                    <td style={{ fontSize: "13px", color: "#6d28d9", fontWeight: "bold" }}>{d.valuation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
