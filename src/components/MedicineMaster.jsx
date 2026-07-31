import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function MedicineMaster({ medicines, setMedicines, triggerToast }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState(null);

  const categories = [
    "Analgesics & Antipyretics",
    "Antibiotics",
    "Rehydration & Electrolytes",
    "Analgesics & Anti-inflammatory",
    "Chronic Care (Diabetes)",
    "Chronic Care (Hypertension)",
    "Antihistamines",
    "Pediatric & Supplements",
    "Gastrointestinal",
    "Deworming",
    "Respiratory"
  ];

  const unitsList = ["Tablets", "Capsules", "Sachets", "Vials", "Bottles", "Units/Inhalers"];

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    code: "",
    formula: "",
    category: "Antibiotics",
    unit: "Tablets",
    shelfLifeMonths: 24,
    storageReq: "Room Temperature (<25°C)",
    unitPrice: 5.0,
    minLevel: 200,
    maxLevel: 2000
  });

  const handleOpenAddModal = () => {
    setEditingMed(null);
    setFormData({
      id: `M${medicines.length + 10}`,
      name: "",
      code: `DRUG-2026-0${medicines.length + 1}`,
      formula: "",
      category: "Antibiotics",
      unit: "Tablets",
      shelfLifeMonths: 24,
      storageReq: "Room Temperature (<25°C)",
      unitPrice: 5.0,
      minLevel: 200,
      maxLevel: 2000
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (med) => {
    setEditingMed(med);
    setFormData({
      id: med.id,
      name: med.name,
      code: med.code || `DRUG-${med.id}`,
      formula: med.formula || "Active Formulation Compound",
      category: med.category,
      unit: med.unit,
      shelfLifeMonths: med.shelfLifeMonths || 24,
      storageReq: med.storageReq || "Room Temperature (<25°C)",
      unitPrice: med.unitPrice,
      minLevel: med.minLevel,
      maxLevel: med.maxLevel
    });
    setIsModalOpen(true);
  };

  const handleSaveMedicine = (e) => {
    e.preventDefault();
    if (editingMed) {
      setMedicines(prev => prev.map(m => m.id === editingMed.id ? { ...m, ...formData } : m));
      triggerToast("Drug Catalog Updated", `${formData.name} details updated.`, "success");
    } else {
      const newMed = {
        ...formData,
        stock: 500,
        batchNo: `BTC-2026-01`,
        expDate: "2027-12-31",
        shelf: "Rack A-1",
        fefoPriority: "Optimal"
      };
      setMedicines(prev => [newMed, ...prev]);
      triggerToast("Drug Added", `${formData.name} registered in central Medicine Master catalog.`, "success");
    }
    setIsModalOpen(false);
  };

  const filteredMedicines = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || (m.code && m.code.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === "All" || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>💊</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Medicine Master Catalog</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Central Drug Dictionary, Drug Master Codes, Active Formulations, Units & Shelf Life Parameters
            </p>
          </div>
          <button className="btn-primary" style={{ width: "auto", padding: "10px 20px" }} onClick={handleOpenAddModal}>
            <Icon name="plus-circle" /> Add New Medicine
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="portal-card" style={{ padding: "16px 24px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <div className="search-box" style={{ maxWidth: "380px", margin: 0 }}>
          <Icon name="search" />
          <input
            type="text"
            placeholder="Search drug name or drug code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>Category:</span>
          <div className="select-wrapper">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories ({medicines.length})</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="portal-card" style={{ padding: 0 }}>
        <div className="table-responsive">
          <table className="indent-table">
            <thead>
              <tr>
                <th>Drug Code & Name</th>
                <th>Category</th>
                <th>Active Formula / Storage</th>
                <th>Unit</th>
                <th>Shelf Life</th>
                <th>Unit Price</th>
                <th>Buffer Level</th>
                <th style={{ textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMedicines.map(med => (
                <tr key={med.id}>
                  <td>
                    <div>
                      <strong style={{ fontSize: "14px", color: "#0f172a" }}>{med.name}</strong>
                      <div style={{ fontSize: "11.5px", color: "#0284c7", fontWeight: "bold" }}>{med.code || `DRUG-${med.id}`}</div>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge" style={{ backgroundColor: "#f0fdf4", color: "#166534", fontWeight: "700" }}>
                      {med.category}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontSize: "12.5px", color: "#334155" }}>{med.formula || "Active Formulation"}</div>
                    <div style={{ fontSize: "11px", color: med.storageReq?.includes("Cold") ? "#0284c7" : "#64748b", fontWeight: med.storageReq?.includes("Cold") ? "bold" : "normal" }}>
                      ❄️ {med.storageReq || "Room Temp (<25°C)"}
                    </div>
                  </td>
                  <td>
                    <span className="status-badge" style={{ backgroundColor: "#e2e8f0", color: "#334155" }}>{med.unit}</span>
                  </td>
                  <td style={{ fontSize: "13px", fontWeight: "600", color: "#0f172a" }}>
                    {med.shelfLifeMonths || 24} Months
                  </td>
                  <td style={{ fontSize: "13.5px", fontWeight: "700", color: "#047857" }}>
                    ₹{med.unitPrice?.toFixed(2)}
                  </td>
                  <td style={{ fontSize: "12px" }}>
                    <div>Min: <strong style={{ color: "#ef4444" }}>{med.minLevel}</strong></div>
                    <div>Max: <strong style={{ color: "#0284c7" }}>{med.maxLevel}</strong></div>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn-action-view" onClick={() => handleOpenEditModal(med)}>
                      <Icon name="edit" /> Edit Drug
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay active">
          <div className="modal-card" style={{ maxWidth: "580px" }}>
            <div className="modal-header">
              <div className="title-section">
                <Icon name="pill" className="header-icon" />
                <div>
                  <h3>{editingMed ? `Edit Drug (${editingMed.name})` : "Add Medicine to Catalog"}</h3>
                  <p>Central drug master parameters</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setIsModalOpen(false)}>
                <Icon name="x" />
              </button>
            </div>
            <form onSubmit={handleSaveMedicine}>
              <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Medicine Name</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Paracetamol 500mg"
                    />
                  </div>
                  <div className="form-group">
                    <label>Drug Code</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="e.g. DRUG-2026-01"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Active Chemical Formula / Ingredient</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={formData.formula}
                    onChange={(e) => setFormData({ ...formData, formula: e.target.value })}
                    placeholder="e.g. Acetaminophen Pure Chemical Compound 500mg"
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Category</label>
                    <div className="select-wrapper">
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        {categories.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Unit</label>
                    <div className="select-wrapper">
                      <select
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        {unitsList.map(u => (
                          <option key={u} value={u}>{u}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Shelf Life (Months)</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.shelfLifeMonths}
                      onChange={(e) => setFormData({ ...formData, shelfLifeMonths: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Storage Requirement</label>
                    <div className="select-wrapper">
                      <select
                        value={formData.storageReq}
                        onChange={(e) => setFormData({ ...formData, storageReq: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        <option value="Room Temperature (<25°C)">Room Temperature (&lt;25°C)</option>
                        <option value="Cold Chain (2°C - 8°C)">Cold Chain (2°C - 8°C)</option>
                        <option value="Deep Freeze (-20°C)">Deep Freeze (-20°C)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
                  <div className="form-group">
                    <label>Unit Price (₹)</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      className="form-control"
                      value={formData.unitPrice}
                      onChange={(e) => setFormData({ ...formData, unitPrice: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Min Buffer</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.minLevel}
                      onChange={(e) => setFormData({ ...formData, minLevel: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Max Level</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.maxLevel}
                      onChange={(e) => setFormData({ ...formData, maxLevel: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
              <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ width: "auto" }}>Save Drug Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
