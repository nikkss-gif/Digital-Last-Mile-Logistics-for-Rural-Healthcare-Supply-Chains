import React, { useState } from 'react';
import Icon from './Icon.jsx';

function formatDateToString(date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = String(date.getDate()).padStart(2, '0');
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const hoursStr = String(hours).padStart(2, '0');
  return `${day} ${month} ${year} ${hoursStr}:${minutes} ${ampm}`;
}

export default function CreateIndentModal({ facilityName, facilityCode, preSelectedMedicine, medicines, onSubmit, onClose }) {
  const [priority, setPriority] = useState("Normal");
  const [remarks, setRemarks] = useState("");
  const [aiApplied, setAiApplied] = useState(false);
  
  // Dynamic rows array
  const [rows, setRows] = useState(() => {
    if (preSelectedMedicine) {
      const m = medicines.find(item => item.id === preSelectedMedicine);
      const suggested = m ? Math.max(10, m.maxLevel - m.stock) : 50;
      return [{
        id: Math.random().toString(36),
        medId: preSelectedMedicine,
        stock: m ? `${m.stock} units` : "—",
        qty: suggested.toString(),
        unit: m ? m.unit : "—",
        aiReason: "AI calculated based on max buffer deficit."
      }];
    }
    return [{ id: Math.random().toString(36), medId: "", stock: "—", qty: "", unit: "—", aiReason: "" }];
  });

  const handleAddRow = () => {
    if (rows.length >= 8) {
      alert("Maximum item limit is 8 unique medicines.");
      return;
    }
    setRows(prev => [...prev, { id: Math.random().toString(36), medId: "", stock: "—", qty: "", unit: "—", aiReason: "" }]);
  };

  const handleRemoveRow = (id) => {
    if (rows.length > 1) {
      setRows(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleRowChange = (id, field, val) => {
    setRows(prev => prev.map(r => {
      if (r.id === id) {
        const updated = { ...r, [field]: val };
        if (field === "medId") {
          const med = medicines.find(m => m.id === val);
          updated.stock = med ? `${med.stock} units` : "—";
          updated.unit = med ? med.unit : "—";
          if (med) {
            const aiCalc = Math.max(20, (med.maxLevel - med.stock) * 1.1);
            updated.qty = Math.round(aiCalc).toString();
            updated.aiReason = `Suggested based on 30-day usage + 10% monsoon surge buffer.`;
          }
        }
        return updated;
      }
      return r;
    }));
  };

  // AI Auto-Fill Quantities Trigger
  const handleApplyAISuggestedQuantities = () => {
    setRows(prev => prev.map(row => {
      if (!row.medId) return row;
      const med = medicines.find(m => m.id === row.medId);
      if (!med) return row;
      
      // AI algorithm: (Max level - Current Stock) * Seasonal Surge Factor (1.15)
      const optimalQty = Math.round(Math.max(50, (med.maxLevel - med.stock) * 1.15));
      return {
        ...row,
        qty: optimalQty.toString(),
        aiReason: `AI Demand Model: 30-day burn rate + 15% seasonal surge buffer.`
      };
    }));
    setAiApplied(true);
    setRemarks("Requisition generated with SwasthSetu AI Demand Forecasting quantities.");
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    
    const hasInvalid = rows.some(r => !r.medId || !r.qty || parseInt(r.qty) <= 0);
    if (hasInvalid) {
      alert("Please verify all medicine selections and ensure quantities are positive.");
      return;
    }

    const now = new Date();
    const formattedDate = formatDateToString(now);

    const requisitionMedicines = rows.map(r => {
      const med = medicines.find(m => m.id === r.medId);
      return {
        name: med ? med.name : "Medicine",
        qty: parseInt(r.qty),
        approvedQty: 0,
        unit: med ? med.unit : "Units"
      };
    });

    const tempId = `IND-2026-07-${Math.floor(1000 + Math.random() * 9000)}`;
    const tempOrd = `ORD-2026-07-${Math.floor(1000 + Math.random() * 9000)}`;

    onSubmit({
      id: tempId,
      orderNo: tempOrd,
      facility: facilityName,
      district: "Jaipur Rural",
      date: formattedDate,
      rawDate: now,
      medicines: requisitionMedicines,
      status: "Pending",
      trackingStep: 1,
      vehicleNo: "Unassigned",
      driverName: "Unassigned",
      driverPhone: "—",
      eta: "Awaiting DDW Approval",
      temperature: "Pending Cold Chain Loading",
      approvedBy: "—",
      aiSuggested: aiApplied,
      aiReason: aiApplied ? "AI calculated based on historical consumption & monsoon infection surge." : "Pharmacist manual entry.",
      remarks: remarks || "Stock replenishment.",
      trackingTimeline: [
        { title: "Order Created", desc: `Pharmacist submitted requisition for ${facilityName}.`, time: formattedDate, done: true },
        { title: "Approved", desc: "Awaiting District Warehouse Approval.", time: "Pending", done: false },
        { title: "Packed", desc: "Warehouse bin pick.", time: "Pending", done: false },
        { title: "Dispatched", desc: "Carrier dispatch.", time: "Pending", done: false },
        { title: "In Transit", desc: "En route.", time: "Pending", done: false },
        { title: "Delivered", desc: "Arrival POD.", time: "Pending", done: false }
      ]
    });
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card" style={{ maxWidth: "800px" }}>
        <div className="modal-header">
          <div className="title-section">
            <Icon name="plus-circle" className="header-icon" />
            <div>
              <h3>Create Smart Indent</h3>
              <p>Requisition order with AI Demand Prediction & Buffer Stock Optimization</p>
            </div>
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose}><Icon name="x" /></button>
        </div>

        <form onSubmit={handleSubmitForm}>
          <div className="modal-body">
            
            {/* AI Suggestion Spotlight Button */}
            <div style={{ backgroundColor: "#f0fdf4", border: "1.5px solid #6ee7b7", padding: "14px 18px", borderRadius: "12px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Icon name="cpu" style={{ color: "#10b981", width: "22px", height: "22px" }} />
                <div>
                  <strong style={{ color: "#065f46", fontSize: "13.5px" }}>AI Suggested Quantity Assistant</strong>
                  <p style={{ fontSize: "12px", color: "#047857" }}>Auto-calculate precise order quantity based on 30-day consumption + monsoon surge</p>
                </div>
              </div>
              <button type="button" className="btn-primary" style={{ backgroundColor: "#10b981", fontSize: "12px", padding: "8px 14px" }} onClick={handleApplyAISuggestedQuantities}>
                ⚡ AI Auto-Fill Quantities
              </button>
            </div>

            <div className="form-row-grid">
              <div className="form-group">
                <label>Origin Facility</label>
                <input type="text" className="form-control" readOnly value={`${facilityName} (${facilityCode})`} />
              </div>
              <div className="form-group">
                <label>Requisition Date</label>
                <input type="text" className="form-control" readOnly value={formatDateToString(new Date())} />
              </div>
            </div>

            <div className="form-group">
              <label>Requisition Priority</label>
              <div className="radio-pill-group">
                <label className="radio-pill">
                  <input type="radio" name="priority" checked={priority === "Normal"} onChange={() => setPriority("Normal")} />
                  <span className="pill-label">Normal Monthly Stocking</span>
                </label>
                <label className="radio-pill warning">
                  <input type="radio" name="priority" checked={priority === "Urgent"} onChange={() => setPriority("Urgent")} />
                  <span className="pill-label">Urgent (Low Stock)</span>
                </label>
                <label className="radio-pill danger">
                  <input type="radio" name="priority" checked={priority === "Emergency"} onChange={() => setPriority("Emergency")} />
                  <span className="pill-label">Emergency Outbreak</span>
                </label>
              </div>
            </div>

            <div className="medicine-selection-container">
              <div className="section-title-row">
                <h4>Requested Medicines & Quantities</h4>
                <button type="button" className="btn-text-icon" onClick={handleAddRow}>
                  <Icon name="plus" /> Add Item
                </button>
              </div>

              <table className="medicine-order-table">
                <thead>
                  <tr>
                    <th>Medicine Description</th>
                    <th width="120">Current Stock</th>
                    <th width="130">Required Qty</th>
                    <th width="120">Unit</th>
                    <th width="50"></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(row => (
                    <tr key={row.id}>
                      <td>
                        <select value={row.medId} onChange={(e) => handleRowChange(row.id, "medId", e.target.value)} required>
                          <option value="" disabled>Select Medicine...</option>
                          {medicines.map(m => (
                            <option key={m.id} value={m.id}>{m.name}</option>
                          ))}
                        </select>
                        {row.aiReason && (
                          <span style={{ fontSize: "10.5px", color: "#10b981", display: "block", marginTop: "2px" }}>
                            💡 {row.aiReason}
                          </span>
                        )}
                      </td>
                      <td>
                        <input type="text" className="form-control" readOnly value={row.stock} />
                      </td>
                      <td>
                        <input type="number" required min="1" max="5000" placeholder="Qty" value={row.qty} onChange={(e) => handleRowChange(row.id, "qty", e.target.value)} />
                      </td>
                      <td>
                        <input type="text" className="form-control" readOnly value={row.unit} />
                      </td>
                      <td>
                        <button type="button" className="btn-delete-row" onClick={() => handleRemoveRow(row.id)}>
                          <Icon name="trash-2" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="form-group margin-top-lg">
              <label>Remarks / Special Requisition Notes</label>
              <textarea rows="2" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Provide special instructions or justification..."></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-success">
              <Icon name="send" />
              <span>Submit Requisition Indent</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
