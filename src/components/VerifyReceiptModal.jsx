import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function VerifyReceiptModal({ shipment, onConfirm, onClose }) {
  // Checkbox state for each medicine row
  const [checkedMeds, setCheckedMeds] = useState(() => {
    const initial = {};
    shipment.medicines.forEach((_, idx) => {
      initial[idx] = true;
    });
    return initial;
  });
  
  const [tempVerified, setTempVerified] = useState(true);

  const toggleCheck = (idx) => {
    setCheckedMeds(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    const allItemsChecked = Object.values(checkedMeds).every(val => val === true);
    if (!allItemsChecked) {
      alert("Please visually inspect and check all items before logging verification.");
      return;
    }
    if (!tempVerified) {
      alert("Cold Chain failure logged. Please initiate discrepancy procedures.");
      return;
    }
    onConfirm(shipment.id, checkedMeds);
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card">
        <div className="modal-header">
          <div className="title-section">
            <Icon name="clipboard-check" className="header-icon" />
            <div>
              <h3>Verify Arrival: {shipment.id}</h3>
              <p>Requisition ID Reference: <strong>{shipment.indentId}</strong></p>
            </div>
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose}><Icon name="x" /></button>
        </div>

        <form onSubmit={handleVerifySubmit}>
          <div className="modal-body">
            
            {/* Cold Chain Verification Banner */}
            <div className="remarks-box" style={{ backgroundColor: "#e0f2fe", borderLeftColor: "#0284c7", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h5 style={{ color: "#0369a1" }}>Cold-Chain Monitor Check</h5>
                <p style={{ color: "#075985" }}>Arriving Shipment Temperature: <strong>{shipment.temperature}</strong> (Safe 2.0 °C to 8.0 °C)</p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" className={`btn-secondary ${tempVerified ? "active" : ""}`} style={{ padding: "6px 12px", fontSize: "12px", borderColor: tempVerified ? "var(--secondary)" : "var(--border)", backgroundColor: tempVerified ? "#e6f7ed" : "#ffffff", color: tempVerified ? "var(--secondary-dark)" : "var(--text-sub)" }} onClick={() => setTempVerified(true)}>
                  Accept
                </button>
                <button type="button" className={`btn-danger-outline ${!tempVerified ? "active" : ""}`} style={{ padding: "6px 12px", fontSize: "12px", borderColor: !tempVerified ? "var(--color-rejected)" : "var(--border)", backgroundColor: !tempVerified ? "var(--color-rejected-bg)" : "#ffffff" }} onClick={() => setTempVerified(false)}>
                  Flag Error
                </button>
              </div>
            </div>

            <div className="section-title-row">
              <h4>Arrived Inventory Checklist</h4>
            </div>

            <table className="detail-items-table">
              <thead>
                <tr>
                  <th width="50">Inspect</th>
                  <th>Medicine Description</th>
                  <th className="text-right">Arrived Qty</th>
                  <th>Packaging Unit</th>
                </tr>
              </thead>
              <tbody>
                {shipment.medicines.map((med, idx) => (
                  <tr key={idx} style={{ cursor: "pointer" }} onClick={() => toggleCheck(idx)}>
                    <td>
                      <label className="checkbox-container" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={!!checkedMeds[idx]} onChange={() => toggleCheck(idx)} />
                        <span className="checkmark" style={{ top: "1px" }}></span>
                      </label>
                    </td>
                    <td><strong>{med.name}</strong></td>
                    <td className="text-right" style={{ fontWeight: 700, color: "var(--text-main)" }}>{med.qty}</td>
                    <td>{med.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary-outline" onClick={onClose}>Cancel Check</button>
            <button type="submit" className="btn-success">
              <Icon name="check-square" />
              <span>Log Receipts & Update Stock</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
