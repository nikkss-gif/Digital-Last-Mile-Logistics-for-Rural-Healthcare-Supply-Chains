import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function Settings({ triggerToast }) {
  const [autoIndent, setAutoIndent] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [tempThreshold, setTempThreshold] = useState(true);

  const handleSaveSettings = () => {
    triggerToast("Settings Saved", "System rules saved successfully.", "success");
  };

  return (
    <div className="portal-card" style={{ padding: "28px" }}>
      <div className="overview-card-header">
        <h4>System & Buffer Stock Preferences</h4>
      </div>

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

      <button type="button" className="btn-primary" style={{ width: "fit-content", marginTop: "32px" }} onClick={handleSaveSettings}>
        <Icon name="check" />
        <span>Apply Changes</span>
      </button>
    </div>
  );
}
