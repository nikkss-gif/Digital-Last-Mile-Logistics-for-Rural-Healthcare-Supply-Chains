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
  hours = hours ? hours : 12; // 12 instead of 0
  const hoursStr = String(hours).padStart(2, '0');
  
  return `${day} ${month} ${year} ${hoursStr}:${minutes} ${ampm}`;
}

export default function CreateIndentModal({ facilityName, facilityCode, preSelectedMedicine, medicines, onSubmit, onClose }) {
  const [priority, setPriority] = useState("Normal");
  const [remarks, setRemarks] = useState("");
  
  // Dynamic rows array
  const [rows, setRows] = useState(() => {
    if (preSelectedMedicine) {
      const m = medicines.find(item => item.id === preSelectedMedicine);
      return [{
        id: Math.random().toString(36),
        medId: preSelectedMedicine,
        stock: m ? `${m.stock} units` : "—",
        qty: "",
        unit: m ? m.unit : "—"
      }];
    }
    return [{ id: Math.random().toString(36), medId: "", stock: "—", qty: "", unit: "—" }];
  });

  const handleAddRow = () => {
    if (rows.length >= 8) {
      alert("Maximum item limit is 8 unique medicines.");
      return;
    }
    setRows(prev => [...prev, { id: Math.random().toString(36), medId: "", stock: "—", qty: "", unit: "—" }]);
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
        }
        return updated;
      }
      return r;
    }));
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    
    const hasInvalid = rows.some(r => !r.medId || !r.qty || r.qty <= 0);
    if (hasInvalid) {
      alert("Please verify all medicine selections and ensure quantities are positive.");
      return;
    }

    const now = new Date();
    const formattedDate = formatDateToString(now);

    const requisitionMedicines = rows.map(r => {
      const med = medicines.find(m => m.id === r.medId);
      return {
        name: med.name,
        qty: parseInt(r.qty),
        approvedQty: 0,
        unit: med.unit
      };
    });

    const tempId = `IND-2025-07-${Math.floor(1000 + Math.random() * 9000)}`;

    onSubmit({
      id: tempId,
      date: formattedDate,
      rawDate: now,
      medicines: requisitionMedicines,
      status: "Pending",
      approvedBy: "—",
      remarks: remarks || "Stock replenishment.",
      history: [
        { title: "Indent Created", desc: `Pharmacist raised indent requisition for ${facilityName}.`, time: formattedDate }
      ]
    });
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card">
        <div className="modal-header">
          <div className="title-section">
            <Icon name="plus-circle" className="header-icon" />
            <div>
              <h3>Create New Indent</h3>
              <p>Initiate a new medicine requisition order to the District Central Warehouse</p>
            </div>
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose}><Icon name="x" /></button>
        </div>

        <form onSubmit={handleSubmitForm}>
          <div className="modal-body">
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
              <label>Emergency Level</label>
              <div className="radio-pill-group">
                <label className="radio-pill">
                  <input type="radio" name="priority" checked={priority === "Normal"} onChange={() => setPriority("Normal")} />
                  <span className="pill-label">Normal Stocking</span>
                </label>
                <label className="radio-pill warning">
                  <input type="radio" name="priority" checked={priority === "Urgent"} onChange={() => setPriority("Urgent")} />
                  <span className="pill-label">Urgent (Low Stock)</span>
                </label>
                <label className="radio-pill danger">
                  <input type="radio" name="priority" checked={priority === "Emergency"} onChange={() => setPriority("Emergency")} />
                  <span className="pill-label">Emergency Requisition</span>
                </label>
              </div>
            </div>

            <div className="medicine-selection-container">
              <div className="section-title-row">
                <h4>Requested Medicines & Quantities</h4>
                <button type="button" className="btn-text-icon" onClick={handleAddRow}>
                  <Icon name="plus" /> Add Medicine
                </button>
              </div>

              <table className="medicine-order-table">
                <thead>
                  <tr>
                    <th>Medicine Name</th>
                    <th width="120">Current Stock</th>
                    <th width="120">Required Qty</th>
                    <th width="150">Packaging Unit</th>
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
                      </td>
                      <td>
                        <input type="text" className="form-control" readOnly value={row.stock} />
                      </td>
                      <td>
                        <input type="number" required min="1" max="1000" placeholder="Qty" value={row.qty} onChange={(e) => handleRowChange(row.id, "qty", e.target.value)} />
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
              <label>Remarks / Special Instructions (Optional)</label>
              <textarea rows="2" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Provide specific instructions or reason..."></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-success">
              <Icon name="send" />
              <span>Submit Requisition</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
