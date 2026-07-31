import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function Settings({ triggerToast }) {
  const [autoIndent, setAutoIndent] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [tempThreshold, setTempThreshold] = useState(true);

  const handleSaveSettings = () => {
    triggerToast("Settings Saved", "Operational preferences updated successfully.", "success");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>⚙️</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Operational Settings & Automation Rules</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Configure Auto-Indent Requisitions, Cold-Chain Threshold Monitoring & Logistics Alerts
            </p>
          </div>

          <button type="button" className="btn-primary" style={{ width: "auto" }} onClick={handleSaveSettings}>
            <Icon name="check-circle" /> Save Preferences
          </button>
        </div>
      </div>

      {/* Settings Options Card */}
      <div className="portal-card" style={{ padding: "28px" }}>
        <h4 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", marginBottom: "20px" }}>
          System Automation Controls
        </h4>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div className="settings-row">
            <div className="settings-info">
              <h5>Auto-Draft Indent Requisitions</h5>
              <p>Automatically create a draft indent when stock for any essential medicine falls below 20%.</p>
            </div>
            <label className="switch-control">
              <input type="checkbox" checked={autoIndent} onChange={(e) => { setAutoIndent(e.target.checked); triggerToast("Auto-Draft Toggle", `Auto-drafting ${e.target.checked ? "enabled" : "disabled"}.`, "info"); }} />
              <span className="switch-slider"></span>
            </label>
          </div>

          <div className="settings-row">
            <div className="settings-info">
              <h5>Cold-Chain Temperature Alerts</h5>
              <p>Receive immediate portal and SMS alerts if vaccines storage temperature falls outside 2.0 °C - 8.0 °C.</p>
            </div>
            <label className="switch-control">
              <input type="checkbox" checked={tempThreshold} onChange={(e) => { setTempThreshold(e.target.checked); triggerToast("Cold-Chain Toggle", `Temperature monitoring ${e.target.checked ? "active" : "disabled"}.`, "info"); }} />
              <span className="switch-slider"></span>
            </label>
          </div>

          <div className="settings-row">
            <div className="settings-info">
              <h5>SMS Delivery Milestones</h5>
              <p>Notify field carrier staff and pharmacist mobile when shipments leave warehouse depot.</p>
            </div>
            <label className="switch-control">
              <input type="checkbox" checked={smsAlerts} onChange={(e) => { setSmsAlerts(e.target.checked); triggerToast("SMS Alerts Toggle", `Logistics alerts ${e.target.checked ? "active" : "disabled"}.`, "info"); }} />
              <span className="switch-slider"></span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
