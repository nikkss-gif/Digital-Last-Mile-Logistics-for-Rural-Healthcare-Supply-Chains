import React from 'react';
import Icon from './Icon.jsx';

export default function ExpiryAlerts({ expiries, setExpiries, triggerToast }) {
  const handleReturnWarehouse = (id, name) => {
    if (confirm(`Do you want to raise a Return Request for expiring batch of ${name}?`)) {
      setExpiries(prev => prev.filter(e => e.id !== id));
      triggerToast("Return Request Raised", `Return transaction logged for ${name}. Logistics will pick up.`, "success");
    }
  };

  const handleDisposal = (id, name) => {
    if (confirm(`Confirm request to dispose of batch of ${name}?`)) {
      setExpiries(prev => prev.filter(e => e.id !== id));
      triggerToast("Disposal Logged", `Chemical waste log recorded for ${name}. Send to disposal bin.`, "warning");
    }
  };

  return (
    <div className="portal-card">
      <div className="portal-header">
        <h4 style={{ fontWeight: 700, fontSize: "15px", color: "var(--text-main)" }}>Expiring Stock Alert Register</h4>
      </div>

      <div className="table-responsive">
        <table className="indent-table">
          <thead>
            <tr>
              <th>Alert ID</th>
              <th>Medicine Description</th>
              <th>Batch Code</th>
              <th>Quantities</th>
              <th>Expiry Date</th>
              <th>Safety Margin</th>
              <th>Alert Status</th>
              <th>Logistics Command</th>
            </tr>
          </thead>
          <tbody>
            {expiries.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: "center", padding: "48px", color: "var(--text-mute)" }}>
                  <Icon name="check-circle" style={{ width: "48px", height: "48px", marginBottom: "12px", display: "inline-block", color: "var(--secondary)" }} />
                  <p style={{ fontSize: "14px", fontWeight: 500 }}>No upcoming expiries detected</p>
                </td>
              </tr>
            ) : (
              expiries.map(exp => (
                <tr key={exp.id}>
                  <td className="td-id">{exp.id}</td>
                  <td><strong>{exp.name}</strong></td>
                  <td><span style={{ fontFamily: "monospace" }}>{exp.batch}</span></td>
                  <td>{exp.qty} Units</td>
                  <td>{exp.expDate}</td>
                  <td>
                    <span className={`badge ${exp.status === "Critical" ? "badge-warning" : "badge-warning"}`} style={{ backgroundColor: exp.status === "Critical" ? "#fee2e2" : "#fef3c7", color: exp.status === "Critical" ? "#ef4444" : "#d97706" }}>
                      {exp.daysLeft} Days Remaining
                    </span>
                  </td>
                  <td>
                    <span style={{ color: exp.status === "Critical" ? "#ef4444" : "#d97706", fontWeight: "bold" }}>
                      {exp.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button className="btn-secondary" style={{ padding: "6px 10px", fontSize: "11.5px" }} onClick={() => handleReturnWarehouse(exp.id, exp.name)}>
                        <Icon name="corner-up-left" style={{ width: "12px", height: "12px" }} />
                        <span>Return Depot</span>
                      </button>
                      <button className="btn-danger-outline" style={{ padding: "6px 10px", fontSize: "11.5px" }} onClick={() => handleDisposal(exp.id, exp.name)}>
                        <Icon name="trash-2" style={{ width: "12px", height: "12px" }} />
                        <span>Dispose</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
