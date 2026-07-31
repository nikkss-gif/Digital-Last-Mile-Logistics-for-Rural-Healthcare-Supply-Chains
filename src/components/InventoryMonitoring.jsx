import React, { useState } from 'react';
import Icon from './Icon.jsx';
import { INITIAL_WAREHOUSES, DISTRICT_STOCK_DATA } from '../data/mockData.js';

export default function InventoryMonitoring({ medicines, triggerToast }) {
  const [activeSubTab, setActiveSubTab] = useState("warehouse"); // "warehouse", "district", "availability"
  const [selectedWarehouse, setSelectedWarehouse] = useState(INITIAL_WAREHOUSES[0].id);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>📊</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Real-Time Inventory Monitoring</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Warehouse-wise Stock Ledgers, District-wise Aggregations & Critical Availability Alerts
            </p>
          </div>
          <button className="btn-secondary" style={{ padding: "10px 18px" }} onClick={() => triggerToast("Ledger Exported", "Inventory ledger exported to CSV successfully.", "info")}>
            <Icon name="download" /> Export Stock Ledger
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="tabs-container" style={{ borderBottom: "2px solid #e2e8f0", paddingBottom: "0" }}>
        <button
          className={`tab-btn ${activeSubTab === "warehouse" ? "active" : ""}`}
          onClick={() => setActiveSubTab("warehouse")}
        >
          🏬 Warehouse-wise Stock
        </button>
        <button
          className={`tab-btn ${activeSubTab === "district" ? "active" : ""}`}
          onClick={() => setActiveSubTab("district")}
        >
          🗺️ District-wise Stock Summary
        </button>
        <button
          className={`tab-btn ${activeSubTab === "availability" ? "active" : ""}`}
          onClick={() => setActiveSubTab("availability")}
        >
          ⚡ Medicine Availability & Deficits
        </button>
      </div>

      {/* View 1: Warehouse-wise Stock */}
      {activeSubTab === "warehouse" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="portal-card" style={{ padding: "16px 24px", display: "flex", flexDirection: "row", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "13.5px", fontWeight: "600", color: "#334155" }}>Select DDW Warehouse:</span>
            <div className="select-wrapper">
              <select
                value={selectedWarehouse}
                onChange={(e) => setSelectedWarehouse(e.target.value)}
                style={{ fontWeight: "600", color: "#0369a1" }}
              >
                {INITIAL_WAREHOUSES.map(wh => (
                  <option key={wh.id} value={wh.id}>{wh.name} ({wh.district})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="portal-card" style={{ padding: 0 }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
                Active Stock Ledger — {INITIAL_WAREHOUSES.find(w => w.id === selectedWarehouse)?.name}
              </h3>
            </div>
            <div className="table-responsive">
              <table className="indent-table">
                <thead>
                  <tr>
                    <th>Medicine Name</th>
                    <th>Category</th>
                    <th>Warehouse Stock</th>
                    <th>Unit</th>
                    <th>Bin Location</th>
                    <th>Buffer Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((med, idx) => {
                    const warehouseStock = Math.round(med.stock * (1 + (idx % 3) * 0.4));
                    const isLow = warehouseStock < med.minLevel * 2;
                    return (
                      <tr key={med.id}>
                        <td>
                          <strong style={{ fontSize: "14px", color: "#0f172a" }}>{med.name}</strong>
                          <div style={{ fontSize: "11px", color: "#64748b" }}>Batch: {med.batchNo}</div>
                        </td>
                        <td><span className="status-badge" style={{ backgroundColor: "#f0f9ff", color: "#0284c7" }}>{med.category}</span></td>
                        <td style={{ fontSize: "14px", fontWeight: "700", color: isLow ? "#ef4444" : "#047857" }}>
                          {warehouseStock.toLocaleString()}
                        </td>
                        <td style={{ fontSize: "12.5px", color: "#475569" }}>{med.unit}</td>
                        <td style={{ fontSize: "12.5px", color: "#64748b" }}>{med.shelf}</td>
                        <td>
                          <span className="status-badge" style={{ backgroundColor: isLow ? "#fee2e2" : "#d1fae5", color: isLow ? "#ef4444" : "#047857" }}>
                            {isLow ? "Low Warehouse Stock" : "Sufficient Buffer"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* View 2: District-wise Stock */}
      {activeSubTab === "district" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
              District-wise Aggregate Stock Metrics (Rajasthan State)
            </h3>
          </div>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>District</th>
                  <th>DDW Warehouses</th>
                  <th>Health Facilities</th>
                  <th>Total Stock Units</th>
                  <th>Stock Valuation</th>
                  <th>Health Index</th>
                  <th>Critical Deficits</th>
                </tr>
              </thead>
              <tbody>
                {DISTRICT_STOCK_DATA.map(dst => (
                  <tr key={dst.district}>
                    <td><strong style={{ fontSize: "14.5px", color: "#0f172a" }}>{dst.district}</strong></td>
                    <td style={{ fontSize: "13px" }}>{dst.totalWarehouses} Central DDW</td>
                    <td style={{ fontSize: "13px" }}>{dst.totalHealthCentres} PHCs / CHCs</td>
                    <td style={{ fontSize: "14px", fontWeight: "700", color: "#0369a1" }}>{dst.totalStockUnits}</td>
                    <td style={{ fontSize: "14px", fontWeight: "700", color: "#047857" }}>{dst.totalStockValue}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: dst.stockHealth.includes("Optimal") ? "#d1fae5" : "#fef3c7", color: dst.stockHealth.includes("Optimal") ? "#047857" : "#b45309" }}>
                        {dst.stockHealth}
                      </span>
                    </td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: dst.criticalDeficits > 0 ? "#fee2e2" : "#f0fdf4", color: dst.criticalDeficits > 0 ? "#ef4444" : "#166534" }}>
                        {dst.criticalDeficits} Items Low
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View 3: Medicine Availability */}
      {activeSubTab === "availability" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
          {medicines.map(med => {
            const isCritical = med.stock <= med.minLevel;
            const isOptimal = med.stock > med.minLevel * 2;
            return (
              <div key={med.id} className="portal-card" style={{ padding: "20px", borderLeft: `5px solid ${isCritical ? "#ef4444" : (isOptimal ? "#10b981" : "#f59e0b")}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>{med.name}</h4>
                  <span className="status-badge" style={{ backgroundColor: isCritical ? "#fee2e2" : (isOptimal ? "#d1fae5" : "#fef3c7"), color: isCritical ? "#ef4444" : (isOptimal ? "#047857" : "#b45309"), fontSize: "11px" }}>
                    {isCritical ? "Critical Deficit" : (isOptimal ? "Optimal Stock" : "Moderate Buffer")}
                  </span>
                </div>
                <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "14px" }}>
                  Category: <strong>{med.category}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", backgroundColor: "#f8fafc", padding: "12px 14px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                  <span>Stock: <strong style={{ color: "#0f172a" }}>{med.stock} {med.unit}</strong></span>
                  <span>Min Buffer: <strong>{med.minLevel}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
