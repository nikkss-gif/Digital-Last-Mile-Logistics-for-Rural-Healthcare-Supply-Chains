import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function MedicineStock({
  medicines,
  setMedicines,
  stockHistory,
  setStockHistory,
  triggerCreateWithMed,
  triggerToast
}) {
  const [activeTab, setActiveTab] = useState("view");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [newMedId, setNewMedId] = useState(medicines[0]?.id || "");
  const [addQty, setAddQty] = useState("");
  const [addBatchNo, setAddBatchNo] = useState("");
  const [addExpDate, setAddExpDate] = useState("");
  const [addShelf, setAddShelf] = useState("Rack A-1");

  const [adjMedId, setAdjMedId] = useState(medicines[0]?.id || "");
  const [adjType, setAdjType] = useState("Addition");
  const [adjQty, setAdjQty] = useState("");
  const [adjReason, setAdjReason] = useState("Damaged packaging write-off");

  const categories = ["All", ...Array.from(new Set(medicines.map(m => m.category)))];

  const filteredMeds = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (m.batchNo && m.batchNo.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === "All" || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleAddStockSubmit = (e) => {
    e.preventDefault();
    if (!addQty || parseInt(addQty) <= 0) {
      triggerToast("Invalid Input", "Please enter a valid stock quantity.", "warning");
      return;
    }

    const qtyToAdd = parseInt(addQty);
    const targetMed = medicines.find(m => m.id === newMedId);

    setMedicines(prev => prev.map(m => {
      if (m.id === newMedId) {
        return {
          ...m,
          stock: m.stock + qtyToAdd,
          batchNo: addBatchNo || m.batchNo,
          expDate: addExpDate || m.expDate,
          shelf: addShelf || m.shelf
        };
      }
      return m;
    }));

    const newLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleString('en-GB'),
      medicineName: targetMed?.name || "Medicine Item",
      type: "Stock Inward",
      qty: `+${qtyToAdd}`,
      batchNo: addBatchNo || targetMed?.batchNo || "N/A",
      user: "Pharmacist / Store Keeper",
      reason: `Direct Batch Inward Supply`
    };

    setStockHistory(prev => [newLog, ...prev]);
    triggerToast("Stock Inward Recorded", `${qtyToAdd} units added to ${targetMed?.name}.`, "success");
    setAddQty("");
    setAddBatchNo("");
    setAddExpDate("");
    setActiveTab("view");
  };

  const handleAdjustmentSubmit = (e) => {
    e.preventDefault();
    if (!adjQty || parseInt(adjQty) <= 0) {
      triggerToast("Invalid Input", "Please enter a valid adjustment quantity.", "warning");
      return;
    }

    const qtyVal = parseInt(adjQty);
    const targetMed = medicines.find(m => m.id === adjMedId);

    setMedicines(prev => prev.map(m => {
      if (m.id === adjMedId) {
        const updatedStock = adjType === "Addition" ? m.stock + qtyVal : Math.max(0, m.stock - qtyVal);
        return { ...m, stock: updatedStock };
      }
      return m;
    }));

    const newLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleString('en-GB'),
      medicineName: targetMed?.name || "Medicine Item",
      type: adjType === "Addition" ? "Adjustment (+)" : "Adjustment (-)",
      qty: adjType === "Addition" ? `+${qtyVal}` : `-${qtyVal}`,
      batchNo: targetMed?.batchNo || "N/A",
      user: "Store Keeper Audit",
      reason: adjReason
    };

    setStockHistory(prev => [newLog, ...prev]);
    triggerToast("Stock Adjusted", `Inventory updated for ${targetMed?.name}.`, "info");
    setAdjQty("");
    setActiveTab("view");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Executive Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>💊</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Facility Medicine Inventory Ledger</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              View Medicine Stock, Add Batch Inwards, Manual Adjustments & Audit Logs
            </p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              className={`tab-btn ${activeTab === "view" ? "active" : ""}`}
              onClick={() => setActiveTab("view")}
            >
              <Icon name="pill" /> View Stock
            </button>
            <button
              className={`tab-btn ${activeTab === "add" ? "active" : ""}`}
              onClick={() => setActiveTab("add")}
            >
              <Icon name="plus-circle" /> Add Batch
            </button>
            <button
              className={`tab-btn ${activeTab === "adjust" ? "active" : ""}`}
              onClick={() => setActiveTab("adjust")}
            >
              <Icon name="edit" /> Adjust Stock
            </button>
            <button
              className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
              onClick={() => setActiveTab("history")}
            >
              <Icon name="history" /> Audit Log
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: VIEW MEDICINES */}
      {activeTab === "view" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div className="search-box" style={{ maxWidth: "380px", margin: 0 }}>
              <Icon name="search" />
              <input 
                type="text" 
                placeholder="Search medicine name, batch number, category..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>Category:</span>
              <div className="select-wrapper">
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                  {categories.map(c => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Medicine Name & ID</th>
                  <th>Category</th>
                  <th>Batch Number</th>
                  <th>Expiry Date</th>
                  <th>Rack Location</th>
                  <th style={{ textAlign: "center" }}>Stock Level</th>
                  <th width="180">Safety Gauge</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMeds.map(med => {
                  const stockPct = Math.min(100, Math.round((med.stock / med.maxLevel) * 100));
                  const isLow = med.stock <= med.minLevel;

                  return (
                    <tr key={med.id}>
                      <td>
                        <div>
                          <strong style={{ fontSize: "14px", color: "#0f172a" }}>{med.name}</strong>
                          <div style={{ fontSize: "11.5px", color: "#64748b" }}>Code: {med.id}</div>
                        </div>
                      </td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: "#f0f9ff", color: "#0284c7" }}>
                          {med.category}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontFamily: "monospace", fontSize: "12.5px", fontWeight: "600" }}>
                          {med.batchNo || "PCM-2026-09"}
                        </span>
                      </td>
                      <td style={{ fontSize: "12.5px", color: "#475569" }}>
                        {med.expDate || "2026-12-31"}
                      </td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0369a1" }}>
                          {med.shelf || "Rack A-1"}
                        </span>
                      </td>
                      <td style={{ textAlign: "center", fontWeight: "700", color: isLow ? "#ef4444" : "#047857", fontSize: "14px" }}>
                        {med.stock.toLocaleString()} {med.unit}
                      </td>
                      <td>
                        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", fontWeight: "700", color: isLow ? "#ef4444" : "#047857" }}>
                            <span>{stockPct}% Capacity</span>
                          </div>
                          <div style={{ width: "100%", height: "6px", backgroundColor: "#e2e8f0", borderRadius: "3px", overflow: "hidden" }}>
                            <div style={{ width: `${stockPct}%`, height: "100%", backgroundColor: isLow ? "#ef4444" : "#10b981" }} />
                          </div>
                        </div>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <button className="btn-action-view" onClick={() => triggerCreateWithMed(med.id)}>
                          <Icon name="plus-circle" /> Requisition
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ADD STOCK */}
      {activeTab === "add" && (
        <div className="portal-card" style={{ padding: "28px", maxWidth: "640px", margin: "0 auto", width: "100%" }}>
          <h3 style={{ fontSize: "17px", fontWeight: "700", marginBottom: "16px", color: "#0f172a" }}>Record Batch Inward Entry</h3>
          <form onSubmit={handleAddStockSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="form-group">
              <label>Select Medicine Item</label>
              <div className="select-wrapper">
                <select value={newMedId} onChange={(e) => setNewMedId(e.target.value)} style={{ width: "100%" }}>
                  {medicines.map(m => <option key={m.id} value={m.id}>{m.name} (Current Stock: {m.stock} {m.unit})</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label>Inward Quantity</label>
                <input type="number" className="form-control" value={addQty} onChange={(e) => setAddQty(e.target.value)} placeholder="e.g. 500" required />
              </div>
              <div className="form-group">
                <label>Batch Number</label>
                <input type="text" className="form-control" value={addBatchNo} onChange={(e) => setAddBatchNo(e.target.value)} placeholder="e.g. BATCH-2026-88" required />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label>Expiry Date</label>
                <input type="date" className="form-control" value={addExpDate} onChange={(e) => setAddExpDate(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Storage Rack</label>
                <input type="text" className="form-control" value={addShelf} onChange={(e) => setAddShelf(e.target.value)} placeholder="e.g. Rack B-3" required />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: "12px" }}>
              <Icon name="check-circle" /> Record Batch Inward Entry
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: ADJUSTMENT */}
      {activeTab === "adjust" && (
        <div className="portal-card" style={{ padding: "28px", maxWidth: "640px", margin: "0 auto", width: "100%" }}>
          <h3 style={{ fontSize: "17px", fontWeight: "700", marginBottom: "16px", color: "#0f172a" }}>Manual Stock Adjustment</h3>
          <form onSubmit={handleAdjustmentSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="form-group">
              <label>Select Medicine Item</label>
              <div className="select-wrapper">
                <select value={adjMedId} onChange={(e) => setAdjMedId(e.target.value)} style={{ width: "100%" }}>
                  {medicines.map(m => <option key={m.id} value={m.id}>{m.name} (Current Stock: {m.stock} {m.unit})</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label>Adjustment Type</label>
                <div className="select-wrapper">
                  <select value={adjType} onChange={(e) => setAdjType(e.target.value)} style={{ width: "100%" }}>
                    <option value="Addition">Stock Addition (+)</option>
                    <option value="Deduction">Stock Deduction / Write-Off (-)</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Adjustment Quantity</label>
                <input type="number" className="form-control" value={adjQty} onChange={(e) => setAdjQty(e.target.value)} placeholder="e.g. 20" required />
              </div>
            </div>

            <div className="form-group">
              <label>Audit Reason</label>
              <div className="select-wrapper">
                <select value={adjReason} onChange={(e) => setAdjReason(e.target.value)} style={{ width: "100%" }}>
                  <option value="Damaged packaging write-off">Damaged packaging write-off</option>
                  <option value="Physical recount audit discrepancy">Physical recount audit discrepancy</option>
                  <option value="Expired stock removal">Expired stock removal</option>
                  <option value="Emergency inter-ward transfer">Emergency inter-ward transfer</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: "12px" }}>
              <Icon name="check-circle" /> Save Adjustment Audit
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: AUDIT LOG */}
      {activeTab === "history" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Audit ID & Time</th>
                  <th>Medicine</th>
                  <th>Movement Type</th>
                  <th>Quantity</th>
                  <th>Batch No</th>
                  <th>Logged By</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {stockHistory.map((log) => (
                  <tr key={log.id}>
                    <td>
                      <strong style={{ fontSize: "12px", color: "#0f172a" }}>{log.id}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{log.date}</div>
                    </td>
                    <td><strong style={{ fontSize: "13.5px", color: "#334155" }}>{log.medicineName}</strong></td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: log.type.includes("Inward") ? "#d1fae5" : "#fee2e2", color: log.type.includes("Inward") ? "#047857" : "#b91c1c" }}>
                        {log.type}
                      </span>
                    </td>
                    <td style={{ fontWeight: "700", color: log.qty.startsWith("+") ? "#10b981" : "#ef4444" }}>
                      {log.qty}
                    </td>
                    <td><span style={{ fontFamily: "monospace", fontSize: "12px" }}>{log.batchNo}</span></td>
                    <td style={{ fontSize: "12.5px" }}>{log.user}</td>
                    <td style={{ fontSize: "12px", color: "#475569" }}>{log.reason}</td>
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
