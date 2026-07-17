import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function MedicineStock({ medicines, triggerCreateWithMed }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredMeds = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "All" || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="portal-card">
      <div className="portal-header">
        <h4 style={{ fontWeight: 700, fontSize: "15px", color: "var(--text-main)" }}>PHC Facility Medicine Ledger</h4>
      </div>

      <div className="table-controls">
        <div className="search-box">
          <Icon name="search" />
          <input 
            type="text" 
            placeholder="Search medicine ledger..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters-row">
          <div className="select-wrapper">
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Antibiotics">Antibiotics</option>
              <option value="Analgesics">Analgesics</option>
              <option value="Vaccines">Vaccines</option>
              <option value="Rehydration">Rehydration</option>
              <option value="Chronic Care">Chronic Care</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="indent-table">
          <thead>
            <tr>
              <th>Medicine Description</th>
              <th>Category</th>
              <th style={{ textAlign: "center" }}>Current Stock</th>
              <th>Packaging Unit</th>
              <th style={{ textAlign: "center" }}>Min Buffer</th>
              <th style={{ textAlign: "center" }}>Max Buffer</th>
              <th width="180">Stock Safety Gauge</th>
              <th>Replenish Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMeds.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: "center", padding: "48px", color: "var(--text-mute)" }}>
                  <Icon name="x-circle" style={{ width: "36px", height: "36px", marginBottom: "8px", display: "inline-block" }} />
                  <p>No matching medicines in ledger.</p>
                </td>
              </tr>
            ) : (
              filteredMeds.map(med => {
                const stockPct = Math.min(100, Math.round((med.stock / med.maxLevel) * 100));
                
                // Set health color state
                let barClass = "high";
                if (med.stock <= med.minLevel) {
                  barClass = "danger";
                } else if (med.stock <= med.minLevel * 1.5) {
                  barClass = "warning";
                }

                return (
                  <tr key={med.id}>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontWeight: 600 }}>{med.name}</span>
                        <span style={{ fontSize: "11px", color: "var(--text-mute)" }}>Code: {med.id}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-warning" style={{ backgroundColor: "#f1f5f9", color: "var(--text-sub)" }}>
                        {med.category}
                      </span>
                    </td>
                    <td style={{ textAlign: "center", fontWeight: "bold", color: med.stock <= med.minLevel ? "var(--color-rejected)" : "var(--text-main)" }}>
                      {med.stock} Units
                    </td>
                    <td>{med.unit}</td>
                    <td style={{ textAlign: "center", color: "var(--text-mute)" }}>{med.minLevel}</td>
                    <td style={{ textAlign: "center", color: "var(--text-mute)" }}>{med.maxLevel}</td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: barClass === "danger" ? "var(--color-rejected)" : (barClass === "warning" ? "var(--color-pending)" : "var(--secondary-dark)") }}>
                          {stockPct}% Capacity ({barClass.toUpperCase()})
                        </span>
                        <div className="stock-bar-container">
                          <div className={`stock-bar-fill ${barClass}`} style={{ width: `${stockPct}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <button className="btn-action-view" onClick={() => triggerCreateWithMed(med.id)}>
                        <Icon name="plus-circle" style={{ width: "12px", height: "12px" }} />
                        <span>Request Indent</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
