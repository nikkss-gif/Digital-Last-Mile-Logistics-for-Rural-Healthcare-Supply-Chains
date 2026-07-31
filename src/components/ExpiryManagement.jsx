import React, { useState } from 'react';
import Icon from './Icon.jsx';
import { FEFO_REDISTRIBUTION_SUGGESTIONS } from '../data/mockData.js';

export default function ExpiryManagement({ expiries, medicines, triggerToast }) {
  const [activeTab, setActiveTab] = useState("near-expiry");
  const [redistributions, setRedistributions] = useState(FEFO_REDISTRIBUTION_SUGGESTIONS);

  const handleInitiateTransfer = (id, medicineName, targetFacility) => {
    setRedistributions(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, status: "Transfer Initiated" };
      }
      return r;
    }));
    triggerToast("Transfer Initiated", `1-Click Redistribution created for ${medicineName} ➔ ${targetFacility}`, "success");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>⏳</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Expiry Management & FEFO Control</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              First-Expiry First-Out (FEFO) Dispatch Engine & Inter-Facility Stock Redistribution
            </p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              className={`tab-btn ${activeTab === "near-expiry" ? "active" : ""}`}
              onClick={() => setActiveTab("near-expiry")}
            >
              <Icon name="alert-triangle" /> Near Expiry ({expiries.length})
            </button>
            <button
              className={`tab-btn ${activeTab === "redistribution" ? "active" : ""}`}
              onClick={() => setActiveTab("redistribution")}
            >
              <Icon name="refresh-cw" /> AI Redistribution ({redistributions.length})
            </button>
            <button
              className={`tab-btn ${activeTab === "fefo-rules" ? "active" : ""}`}
              onClick={() => setActiveTab("fefo-rules")}
            >
              <Icon name="shield-check" /> FEFO Engine Rules
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: NEAR EXPIRY MONITORING */}
      {activeTab === "near-expiry" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Medicine Description</th>
                  <th>Batch Number</th>
                  <th>Expiry Date</th>
                  <th>Days Remaining</th>
                  <th>Stock Quantity</th>
                  <th>FEFO Risk Level</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {expiries.map(exp => (
                  <tr key={exp.id}>
                    <td><strong style={{ fontSize: "14px", color: "#0f172a" }}>{exp.name}</strong></td>
                    <td><span style={{ fontFamily: "monospace", fontSize: "12.5px" }}>{exp.batchNo || exp.batch}</span></td>
                    <td style={{ fontWeight: "700", color: "#ef4444", fontSize: "13px" }}>{exp.expDate}</td>
                    <td style={{ fontWeight: "700", fontSize: "13px" }}>{exp.daysLeft || 18} Days</td>
                    <td style={{ fontSize: "13.5px" }}>{exp.qty} Units</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: "#fee2e2", color: "#ef4444", fontWeight: "700" }}>
                        {exp.status || "Critical FEFO"}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn-action-view" onClick={() => setActiveTab("redistribution")}>
                        <Icon name="refresh-cw" /> Propose Redistribution
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: AI REDISTRIBUTION RECOMMENDATION */}
      {activeTab === "redistribution" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="portal-card" style={{ padding: "20px", borderLeft: "5px solid #0284c7", background: "linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)" }}>
            <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0369a1" }}>💡 AI Inter-Facility Stock Redistribution Model</h4>
            <p style={{ fontSize: "13px", color: "#0284c7", marginTop: "4px" }}>
              Identifies slow-moving stocks approaching expiration and generates instant dispatch transfers to high-volume health centres.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "20px" }}>
            {redistributions.map(item => (
              <div key={item.id} className="portal-card" style={{ padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <span className="status-badge" style={{ backgroundColor: "#fee2e2", color: "#ef4444", fontWeight: "700" }}>
                    Expiring in {item.daysToExpiry} Days
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#10b981" }}>Est Savings: {item.savingsValue}</span>
                </div>

                <h4 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>{item.medicineName} (Batch: {item.batchNo})</h4>
                <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 14px 0" }}>Expiry Date: {item.expDate}</p>

                <div style={{ backgroundColor: "#f8fafc", padding: "12px 14px", borderRadius: "10px", border: "1px solid #e2e8f0", fontSize: "13px", marginBottom: "14px" }}>
                  <div>📤 <strong>Surplus Source:</strong> {item.surplusFacility} ({item.surplusQty} Units)</div>
                  <div style={{ marginTop: "4px" }}>📥 <strong>Target Destination:</strong> {item.targetFacility}</div>
                </div>

                <p style={{ fontSize: "12px", color: "#475569", lineHeight: "1.4", marginBottom: "16px" }}>
                  <strong>AI Rationale:</strong> {item.reason}
                </p>

                <button
                  className="btn-primary"
                  disabled={item.status === "Transfer Initiated"}
                  style={{ backgroundColor: item.status === "Transfer Initiated" ? "#10b981" : "#0284c7", width: "100%" }}
                  onClick={() => handleInitiateTransfer(item.id, item.medicineName, item.targetFacility)}
                >
                  <Icon name={item.status === "Transfer Initiated" ? "check-circle" : "send"} />
                  <span>{item.status === "Transfer Initiated" ? "Transfer Scheduled & Locked" : "1-Click Initiate Stock Transfer"}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: FEFO DISPATCH RULES */}
      {activeTab === "fefo-rules" && (
        <div className="portal-card" style={{ padding: "24px" }}>
          <h4 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "12px", color: "#0f172a" }}>First-Expiry First-Out (FEFO) Protocol Active</h4>
          <p style={{ fontSize: "13px", color: "#475569", lineHeight: "1.6" }}>
            When storekeepers pack drug dispatches for indents, SwasthSetu enforces mandatory FEFO picking validation. Bins with earlier expiry dates are automatically locked to the pick list first, preventing warehouse staff from releasing newer batches while older stock remains in rack storage.
          </p>
        </div>
      )}
    </div>
  );
}
