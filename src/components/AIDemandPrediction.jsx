import React, { useState } from 'react';
import Icon from './Icon.jsx';
import { AI_DEMAND_FORECAST } from '../data/mockData.js';

export default function AIDemandPrediction({ triggerCreateWithMed, triggerToast }) {
  const [activeTab, setActiveTab] = useState("seasonal");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Module Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", width: "100%" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="status-badge" style={{ backgroundColor: "#d1fae5", color: "#047857", fontSize: "11px", fontWeight: "700" }}>
                ⚡ Machine Learning Active
              </span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>AI Demand Prediction Engine</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Predictive Analytics Mapping Seasonal Outbreaks, District Consumption & Smart Buffer Triggers
            </p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              className={`tab-btn ${activeTab === "seasonal" ? "active" : ""}`}
              onClick={() => setActiveTab("seasonal")}
            >
              <Icon name="activity" /> Seasonal Forecast
            </button>
            <button
              className={`tab-btn ${activeTab === "district" ? "active" : ""}`}
              onClick={() => setActiveTab("district")}
            >
              <Icon name="map-pin" /> District Demand
            </button>
            <button
              className={`tab-btn ${activeTab === "phc" ? "active" : ""}`}
              onClick={() => setActiveTab("phc")}
            >
              <Icon name="hospital" /> PHC Breakdown
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: SEASONAL OUTBREAK FORECAST */}
      {activeTab === "seasonal" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {AI_DEMAND_FORECAST.seasonalOutbreakForecast.map((outbreak, idx) => (
            <div key={idx} className="portal-card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
                <div>
                  <span className="status-badge" style={{ backgroundColor: "#fee2e2", color: "#ef4444", fontWeight: "700" }}>
                    {outbreak.impactLevel}
                  </span>
                  <h4 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", marginTop: "6px" }}>
                    {outbreak.disease} ({outbreak.months})
                  </h4>
                </div>
                <button className="btn-secondary" style={{ width: "auto" }} onClick={() => triggerToast("AI Model Executed", "Seasonal parameters re-calibrated.", "success")}>
                  <Icon name="refresh-cw" /> Recalculate AI Model
                </button>
              </div>

              <div className="table-responsive">
                <table className="indent-table">
                  <thead>
                    <tr>
                      <th>Recommended Medicine</th>
                      <th>Current Local Stock</th>
                      <th>AI Predicted Demand (90 Days)</th>
                      <th>AI Stock Health Status</th>
                      <th style={{ textAlign: "right" }}>Action Trigger</th>
                    </tr>
                  </thead>
                  <tbody>
                    {outbreak.recommendedMeds.map((med, mIdx) => (
                      <tr key={mIdx}>
                        <td style={{ fontWeight: "700", color: "#0f172a" }}>{med.name}</td>
                        <td style={{ fontSize: "13.5px" }}>{med.currentStock}</td>
                        <td style={{ fontWeight: "700", color: "#0284c7", fontSize: "13.5px" }}>{med.predictedDemand}</td>
                        <td>
                          <span className="status-badge" style={{ backgroundColor: med.status.includes("Deficit") || med.status.includes("Shortage") ? "#fee2e2" : "#d1fae5", color: med.status.includes("Deficit") || med.status.includes("Shortage") ? "#ef4444" : "#047857" }}>
                            {med.status}
                          </span>
                        </td>
                        <td style={{ textAlign: "right" }}>
                          <button className="btn-primary" style={{ fontSize: "12px", padding: "6px 14px", width: "auto" }} onClick={() => triggerCreateWithMed("M03")}>
                            <Icon name="zap" /> Auto-Raise Smart Indent
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: DISTRICT-WISE DEMAND */}
      {activeTab === "district" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>District Name</th>
                  <th>Predicted 30-Day Demand</th>
                  <th>Demand Trend</th>
                  <th>Primary Consumed Category</th>
                  <th>Risk Profile</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {AI_DEMAND_FORECAST.districtSummary.map((dist, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: "700", fontSize: "14px", color: "#0f172a" }}>{dist.district}</td>
                    <td style={{ fontWeight: "700", color: "#0284c7", fontSize: "13.5px" }}>{dist.totalDemand}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: dist.trend.includes("+22%") || dist.trend.includes("+14%") ? "#fef3c7" : "#d1fae5", color: dist.trend.includes("+22%") || dist.trend.includes("+14%") ? "#b45309" : "#047857" }}>
                        {dist.trend}
                      </span>
                    </td>
                    <td style={{ fontSize: "13px" }}>{dist.topCategory}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: dist.riskLevel.includes("High") ? "#fee2e2" : "#f1f5f9", color: dist.riskLevel.includes("High") ? "#ef4444" : "#475569" }}>
                        {dist.riskLevel}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn-action-view" onClick={() => triggerToast("District Report", `Loaded AI demand breakdown for ${dist.district}`, "info")}>
                        View Breakdown
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PHC-WISE DEMAND BREAKDOWN */}
      {activeTab === "phc" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Health Facility Name</th>
                  <th>Population Covered</th>
                  <th>Current Monthly Avg</th>
                  <th>AI Predicted Next Month</th>
                  <th>Surge Justification Factor</th>
                </tr>
              </thead>
              <tbody>
                {AI_DEMAND_FORECAST.phcBreakdown.map((phc, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: "700", color: "#0f172a" }}>{phc.phc}</td>
                    <td style={{ fontSize: "13px" }}>{phc.populationCovered} Citizens</td>
                    <td style={{ fontSize: "13px" }}>{phc.monthlyAvg}</td>
                    <td style={{ fontWeight: "700", color: "#0284c7", fontSize: "13.5px" }}>{phc.predictedNextMonth}</td>
                    <td style={{ fontSize: "12.5px", color: "#475569" }}>{phc.surgeReason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
