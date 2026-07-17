import React from 'react';
import Icon from './Icon.jsx';

export default function Reports() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      <div className="overview-grid" style={{ gridTemplateColumns: "1.2fr 1fr" }}>
        {/* KPI Cards */}
        <div className="portal-card" style={{ padding: "24px" }}>
          <div className="overview-card-header">
            <h4>Consumption Analytics</h4>
          </div>
          <div className="metadata-cards" style={{ gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "0" }}>
            <div className="meta-card">
              <span className="meta-label">Fulfillment Rate</span>
              <strong style={{ fontSize: "28px", color: "var(--secondary-dark)" }}>88%</strong>
              <span style={{ fontSize: "11px", color: "var(--text-mute)" }}>District WH Average: 84%</span>
            </div>
            <div className="meta-card">
              <span className="meta-label">Auto-Replenish Ratio</span>
              <strong style={{ fontSize: "28px", color: "var(--primary)" }}>64%</strong>
              <span style={{ fontSize: "11px", color: "var(--text-mute)" }}>Calculated on Safety Limit</span>
            </div>
          </div>
        </div>

        {/* Category Pie Chart */}
        <div className="portal-card" style={{ padding: "24px" }}>
          <div className="overview-card-header">
            <h4>Category Breakdown</h4>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            {/* SVG Donut Chart */}
            <svg width="120" height="120" viewBox="0 0 42 42" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#f1f5f9" strokeWidth="6"></circle>
              
              {/* Category 1: Antibiotics (35%) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="6" strokeDasharray="35 65" strokeDashoffset="0"></circle>
              
              {/* Category 2: Analgesics (25%) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#0284c7" strokeWidth="6" strokeDasharray="25 75" strokeDashoffset="-35"></circle>

              {/* Category 3: Rehydration (20%) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#f59e0b" strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="-60"></circle>

              {/* Category 4: Others (20%) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#8b5cf6" strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="-80"></circle>
            </svg>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11.5px" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "#10b981", borderRadius: "2px" }}></span>
                <span>Antibiotics (35%)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11.5px" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "#0284c7", borderRadius: "2px" }}></span>
                <span>Analgesics (25%)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11.5px" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "#f59e0b", borderRadius: "2px" }}></span>
                <span>Rehydration (20%)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11.5px" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "#8b5cf6", borderRadius: "2px" }}></span>
                <span>Chronic Care (20%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="portal-card" style={{ padding: "24px" }}>
        <div className="overview-card-header">
          <h4>Supply Flow Report Ledger</h4>
        </div>
        <div className="table-responsive">
          <table className="detail-items-table">
            <thead>
              <tr>
                <th>Reporting Metric</th>
                <th>Optimal Margin</th>
                <th>Current Value</th>
                <th>Status Assessment</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Vaccine Storage Temp Control</strong></td>
                <td>2.0 °C to 8.0 °C</td>
                <td>4.2 °C</td>
                <td><span className="badge badge-warning" style={{ backgroundColor: "#e6f7ed", color: "#10b981" }}>Safe Zone</span></td>
              </tr>
              <tr>
                <td><strong>Average Dispatch Response Time</strong></td>
                <td>&lt; 36 Hours</td>
                <td>28.5 Hours</td>
                <td><span className="badge badge-warning" style={{ backgroundColor: "#e6f7ed", color: "#10b981" }}>Optimal</span></td>
              </tr>
              <tr>
                <td><strong>Buffer Stock Sufficiency (Months)</strong></td>
                <td>1.5 Months minimum</td>
                <td>1.2 Months</td>
                <td><span className="badge badge-warning" style={{ backgroundColor: "#fef3c7", color: "#d97706" }}>Critical Level</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
