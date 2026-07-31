import React, { useState, useMemo, useCallback } from 'react';
import Icon from './Icon.jsx';
import { INITIAL_WAREHOUSES, INITIAL_MEDICINES, FLEET_VEHICLES } from '../data/mockData.js';

export default function WarehouseManagement({ triggerToast }) {
  const [warehouses, setWarehouses] = useState(INITIAL_WAREHOUSES);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  
  // Modal for Edit / Create Hub
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState(null);

  // Modal for Detailed Hub Stock & Medicine Breakdown
  const [selectedWarehouseForDetails, setSelectedWarehouseForDetails] = useState(null);
  const [detailsSearchTerm, setDetailsSearchTerm] = useState("");
  const [detailsCategoryFilter, setDetailsCategoryFilter] = useState("All");

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    district: "Jaipur",
    address: "",
    manager: "",
    phone: "",
    totalCapacity: 40000,
    currentStock: 25000,
    status: "Active",
    coldChainUnits: 4,
    totalVehicles: 3
  });

  // Mock comprehensive medicine stock list customized per warehouse
  const getWarehouseStock = useCallback((whCode) => {
    // Generate customized stock multipliers based on warehouse
    const multiplier = whCode?.includes("JPR") ? 1.5 : (whCode?.includes("JDH") ? 1.2 : 0.9);
    
    return [
      { id: "MED-101", name: "Paracetamol 500mg", category: "Analgesics & Antipyretics", batchNo: "PCM-2026-09", expDate: "2026-11-15", stock: Math.round(1450 * multiplier), unit: "Tablets", storageType: "Room Temp (Rack A-1)", minLevel: 300, unitPrice: 1.2, status: "Optimal" },
      { id: "MED-102", name: "Amoxicillin 250mg", category: "Antibiotics", batchNo: "AMX-2026-04", expDate: "2026-08-20", stock: Math.round(180 * multiplier), unit: "Capsules", storageType: "Room Temp (Rack A-3)", minLevel: 250, unitPrice: 4.5, status: "Low Stock Warning" },
      { id: "MED-103", name: "Insulin Injection (100IU/ml)", category: "Cold Chain Biologics", batchNo: "INS-2026-02", expDate: "2026-10-30", stock: Math.round(420 * multiplier), unit: "Vials", storageType: "❄️ Cold Chain (2°C–8°C)", minLevel: 100, unitPrice: 145.0, status: "Optimal" },
      { id: "MED-104", name: "Covishield Vaccine", category: "Cold Chain Biologics", batchNo: "COV-2026-88", expDate: "2026-09-12", stock: Math.round(310 * multiplier), unit: "Doses", storageType: "❄️ Cold Chain (2°C–8°C)", minLevel: 80, unitPrice: 210.0, status: "Optimal" },
      { id: "MED-105", name: "ORS Powder (21.8g)", category: "Rehydration & Electrolytes", batchNo: "ORS-2026-11", expDate: "2027-05-10", stock: Math.round(820 * multiplier), unit: "Sachets", storageType: "Room Temp (Rack B-2)", minLevel: 400, unitPrice: 5.0, status: "Optimal" },
      { id: "MED-106", name: "Ibuprofen 400mg", category: "Analgesics & Anti-inflammatory", batchNo: "IBU-2026-02", expDate: "2026-08-12", stock: Math.round(65 * multiplier), unit: "Tablets", storageType: "Room Temp (Rack A-2)", minLevel: 150, unitPrice: 2.1, status: "Critical FEFO" },
      { id: "MED-107", name: "Metformin 500mg", category: "Chronic Care (Diabetes)", batchNo: "MET-2026-14", expDate: "2027-09-30", stock: Math.round(2400 * multiplier), unit: "Tablets", storageType: "Room Temp (Rack C-1)", minLevel: 500, unitPrice: 1.8, status: "Optimal" },
      { id: "MED-108", name: "Amlodipine 5mg", category: "Chronic Care (Hypertension)", batchNo: "AML-2026-08", expDate: "2027-01-25", stock: Math.round(95 * multiplier), unit: "Tablets", storageType: "Room Temp (Rack C-2)", minLevel: 200, unitPrice: 1.5, status: "Low Stock Warning" },
      { id: "MED-109", name: "Oxytocin Injection 5IU", category: "Maternal & Emergency Care", batchNo: "OXY-2026-03", expDate: "2026-12-01", stock: Math.round(540 * multiplier), unit: "Ampoules", storageType: "❄️ Cold Chain (2°C–8°C)", minLevel: 150, unitPrice: 35.0, status: "Optimal" },
      { id: "MED-110", name: "Azithromycin 500mg", category: "Antibiotics", batchNo: "AZ-2026-05", expDate: "2026-08-18", stock: Math.round(110 * multiplier), unit: "Tablets", storageType: "Room Temp (Rack B-1)", minLevel: 200, unitPrice: 12.0, status: "Critical FEFO" }
    ];
  }, []);

  const handleOpenCreateModal = useCallback(() => {
    setEditingWarehouse(null);
    setFormData({
      name: "",
      code: `DDW-WH-0${warehouses.length + 1}`,
      district: "Jaipur",
      address: "",
      manager: "",
      phone: "+91 ",
      totalCapacity: 40000,
      currentStock: 25000,
      status: "Active",
      coldChainUnits: 4,
      totalVehicles: 3
    });
    setIsModalOpen(true);
  }, [warehouses.length]);

  const handleOpenEditModal = useCallback((e, wh) => {
    e.stopPropagation();
    setEditingWarehouse(wh);
    setFormData({ ...wh });
    setIsModalOpen(true);
  }, []);

  const handleSaveWarehouse = useCallback((e) => {
    e.preventDefault();
    if (editingWarehouse) {
      setWarehouses(prev => prev.map(w => w.id === editingWarehouse.id ? { ...w, ...formData } : w));
      triggerToast("Warehouse Record Updated", `${formData.name} updated successfully.`, "success");
    } else {
      const newWh = {
        id: `WH-00${warehouses.length + 1}`,
        ...formData
      };
      setWarehouses(prev => [newWh, ...prev]);
      triggerToast("Warehouse Created", `${formData.name} registered under ${formData.district} district.`, "success");
    }
    setIsModalOpen(false);
  }, [editingWarehouse, formData, warehouses.length, triggerToast]);

  const filteredWarehouses = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return warehouses.filter(w => {
      const matchesSearch = w.name.toLowerCase().includes(term) || w.district.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "All" || w.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [warehouses, searchTerm, statusFilter]);

  // Filtered medicine list inside selected warehouse details modal
  const activeWhStock = useMemo(() => {
    return selectedWarehouseForDetails ? getWarehouseStock(selectedWarehouseForDetails.code) : [];
  }, [selectedWarehouseForDetails, getWarehouseStock]);

  const filteredWhStock = useMemo(() => {
    const term = detailsSearchTerm.toLowerCase();
    return activeWhStock.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(term) ||
                            item.batchNo.toLowerCase().includes(term) ||
                            item.category.toLowerCase().includes(term);
      const matchesCat = detailsCategoryFilter === "All" || item.category.includes(detailsCategoryFilter);
      return matchesSearch && matchesCat;
    });
  }, [activeWhStock, detailsSearchTerm, detailsCategoryFilter]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🏬</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Warehouse Management & Capacity Hub</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              District Drug Warehouse (DDW) Hubs, Storage Utilization, Cold Units & Operational Stock Inspections
            </p>
          </div>
          <button className="btn-primary" style={{ width: "auto", padding: "10px 20px" }} onClick={handleOpenCreateModal}>
            <Icon name="plus-circle" /> Create Warehouse Hub
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="portal-card" style={{ padding: "16px 24px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <div className="search-box" style={{ maxWidth: "380px", margin: 0 }}>
          <Icon name="search" />
          <input
            type="text"
            placeholder="Search warehouse by name or district..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>Status Filter:</span>
          <div className="select-wrapper">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses ({warehouses.length})</option>
              <option value="Active">Active</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Warehouse Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
        {filteredWarehouses.map(wh => {
          const utilizationPct = Math.round((wh.currentStock / wh.totalCapacity) * 100);
          return (
            <div
              key={wh.id}
              className="portal-card warehouse-card"
              onClick={() => setSelectedWarehouseForDetails(wh)}
              style={{
                padding: "20px",
                borderTop: `4px solid ${wh.status === "Active" ? "#10b981" : wh.status === "Maintenance" ? "#f59e0b" : "#ef4444"}`,
                borderLeft: "1px solid #E2E8F0",
                borderRight: "1px solid #E2E8F0",
                borderBottom: "1px solid #E2E8F0",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                backgroundColor: "#FFFFFF"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 20px 35px -10px rgba(37, 99, 235, 0.18), 0 4px 12px rgba(0, 0, 0, 0.04)";
                e.currentTarget.style.borderColor = "#2563EB";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "#E2E8F0";
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <div>
                  <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0369a1", fontSize: "11px", fontWeight: "700" }}>{wh.code}</span>
                  <h3 style={{ fontSize: "16.5px", fontWeight: "700", color: "#0f172a", marginTop: "6px" }}>{wh.name}</h3>
                  <p style={{ fontSize: "12px", color: "#64748b" }}>District: <strong>{wh.district}</strong></p>
                </div>
                <span className="status-badge" style={{ backgroundColor: wh.status === "Active" ? "#d1fae5" : wh.status === "Maintenance" ? "#fef3c7" : "#fee2e2", color: wh.status === "Active" ? "#047857" : wh.status === "Maintenance" ? "#b45309" : "#ef4444" }}>
                  ● {wh.status}
                </span>
              </div>

              <div style={{ fontSize: "12.5px", color: "#475569", marginBottom: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                <div>📍 <strong>Address:</strong> {wh.address}</div>
                <div>👤 <strong>Manager:</strong> {wh.manager} ({wh.phone})</div>
              </div>

              {/* Capacity Progress Bar */}
              <div style={{ backgroundColor: "#f8fafc", padding: "12px 14px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
                  <span style={{ fontWeight: "600", color: "#334155" }}>Storage Capacity</span>
                  <strong style={{ color: utilizationPct > 85 ? "#ef4444" : "#0284c7" }}>{utilizationPct}% ({wh.currentStock.toLocaleString()} / {wh.totalCapacity.toLocaleString()})</strong>
                </div>
                <div style={{ width: "100%", height: "8px", backgroundColor: "#e2e8f0", borderRadius: "4px", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${utilizationPct}%`,
                      height: "100%",
                      backgroundColor: utilizationPct > 85 ? "#ef4444" : (utilizationPct > 70 ? "#f59e0b" : "#10b981"),
                      borderRadius: "4px",
                      transition: "width 0.4s ease"
                    }}
                  />
                </div>
              </div>

              {/* Cold units and fleet stats row */}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b", marginTop: "12px" }}>
                <span>❄️ <strong>{wh.coldChainUnits}</strong> Cold Units</span>
                <span>🚛 <strong>{wh.totalVehicles}</strong> Fleet Vans</span>
              </div>

              {/* Card Action Buttons Row */}
              <div style={{ display: "flex", flexDirection: "row", gap: "10px", alignItems: "center", marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #f1f5f9" }}>
                <button
                  className="btn-primary"
                  style={{ flex: 1, padding: "8px 14px", fontSize: "12.5px", background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)", whiteSpace: "nowrap", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", transition: "all 0.2s ease", cursor: "pointer" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                  onClick={(e) => { e.stopPropagation(); setSelectedWarehouseForDetails(wh); }}
                >
                  <Icon name="eye" /> Inspect Hub Stock
                </button>
                
                <button
                  className="btn-action-view"
                  style={{ padding: "8px 14px", fontSize: "12px", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "6px", flexShrink: 0, transition: "all 0.2s ease", cursor: "pointer" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.backgroundColor = "#e2e8f0"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.backgroundColor = "transparent"; }}
                  onClick={(e) => handleOpenEditModal(e, wh)}
                >
                  <Icon name="edit" /> Edit Hub
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* DETAILED WAREHOUSE INVENTORY & MEDICINE STOCK BREAKDOWN MODAL */}
      {selectedWarehouseForDetails && (
        <div className="modal-overlay active" onClick={() => setSelectedWarehouseForDetails(null)}>
          <div className="modal-card" style={{ maxWidth: "1000px", width: "95%" }} onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Header */}
            <div className="modal-header" style={{ background: "linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)", borderBottom: "2px solid #e2e8f0", padding: "20px 24px" }}>
              <div className="title-section" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", backgroundColor: "#0284c7", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name="hospital" style={{ width: "24px", height: "24px" }} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0369a1", fontSize: "11px", fontWeight: "700" }}>
                      {selectedWarehouseForDetails.code}
                    </span>
                    <h3 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a" }}>
                      {selectedWarehouseForDetails.name}
                    </h3>
                    <span className="status-badge" style={{ backgroundColor: selectedWarehouseForDetails.status === "Active" ? "#d1fae5" : "#fef3c7", color: selectedWarehouseForDetails.status === "Active" ? "#047857" : "#b45309" }}>
                      ● {selectedWarehouseForDetails.status}
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
                    📍 {selectedWarehouseForDetails.address} • 👤 Manager: <strong>{selectedWarehouseForDetails.manager}</strong> ({selectedWarehouseForDetails.phone})
                  </p>
                </div>
              </div>

              <button className="btn-close-modal" onClick={() => setSelectedWarehouseForDetails(null)}>
                <Icon name="x" />
              </button>
            </div>

            <div className="modal-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              
              {/* Storage KPI Bar */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px" }}>
                <div style={{ backgroundColor: "#f0f9ff", padding: "14px 16px", borderRadius: "12px", borderLeft: "4px solid #0284c7" }}>
                  <div style={{ fontSize: "12px", color: "#0369a1", fontWeight: "600" }}>Total Capacity Used</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "2px" }}>
                    {Math.round((selectedWarehouseForDetails.currentStock / selectedWarehouseForDetails.totalCapacity) * 100)}%
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
                    {selectedWarehouseForDetails.currentStock.toLocaleString()} / {selectedWarehouseForDetails.totalCapacity.toLocaleString()} Units
                  </div>
                </div>

                <div style={{ backgroundColor: "#f0fdf4", padding: "14px 16px", borderRadius: "12px", borderLeft: "4px solid #10b981" }}>
                  <div style={{ fontSize: "12px", color: "#166534", fontWeight: "600" }}>In-Stock Drug Batches</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "2px" }}>
                    {activeWhStock.length} Categories
                  </div>
                  <div style={{ fontSize: "11px", color: "#059669", marginTop: "2px" }}>
                    Essential Drug List Compliant
                  </div>
                </div>

                <div style={{ backgroundColor: "#fffbeb", padding: "14px 16px", borderRadius: "12px", borderLeft: "4px solid #f59e0b" }}>
                  <div style={{ fontSize: "12px", color: "#b45309", fontWeight: "600" }}>Cold Chain Storage</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "2px" }}>
                    {selectedWarehouseForDetails.coldChainUnits} Units Active
                  </div>
                  <div style={{ fontSize: "11px", color: "#b45309", marginTop: "2px" }}>
                    2°C–8°C Biologics & Vaccines
                  </div>
                </div>

                <div style={{ backgroundColor: "#f5f3ff", padding: "14px 16px", borderRadius: "12px", borderLeft: "4px solid #7c3aed" }}>
                  <div style={{ fontSize: "12px", color: "#6d28d9", fontWeight: "600" }}>Fleet Dispatch Capacity</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "2px" }}>
                    {selectedWarehouseForDetails.totalVehicles} Vehicles
                  </div>
                  <div style={{ fontSize: "11px", color: "#7c3aed", marginTop: "2px" }}>
                    Cold Chain Express Vans
                  </div>
                </div>
              </div>

              {/* Medicine Filter Bar */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", backgroundColor: "#f8fafc", padding: "12px 16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1, maxWidth: "360px" }}>
                  <Icon name="search" style={{ color: "#64748b" }} />
                  <input
                    type="text"
                    placeholder="Filter warehouse medicines or batch..."
                    value={detailsSearchTerm}
                    onChange={(e) => setDetailsSearchTerm(e.target.value)}
                    style={{ border: "none", background: "transparent", outline: "none", width: "100%", fontSize: "13.5px" }}
                  />
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ fontSize: "12.5px", fontWeight: "600", color: "#64748b" }}>Category:</span>
                  <div className="select-wrapper">
                    <select
                      value={detailsCategoryFilter}
                      onChange={(e) => setDetailsCategoryFilter(e.target.value)}
                      style={{ fontSize: "13px", padding: "6px 12px" }}
                    >
                      <option value="All">All Categories</option>
                      <option value="Analgesics">Analgesics & Antipyretics</option>
                      <option value="Antibiotics">Antibiotics</option>
                      <option value="Cold Chain">Cold Chain Biologics</option>
                      <option value="Chronic Care">Chronic Care</option>
                      <option value="Maternal">Maternal & Emergency</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Medicine Stock Table */}
              <div style={{ maxHeight: "340px", overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
                <table className="indent-table" style={{ margin: 0, width: "100%" }}>
                  <thead style={{ position: "sticky", top: 0, backgroundColor: "#f8fafc", zIndex: 5 }}>
                    <tr>
                      <th>Medicine Code & Name</th>
                      <th>Category</th>
                      <th>Storage Condition</th>
                      <th>Batch & Expiry</th>
                      <th>Available Stock</th>
                      <th>Unit Price</th>
                      <th>Total Value</th>
                      <th style={{ textAlign: "right" }}>FEFO Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredWhStock.length > 0 ? (
                      filteredWhStock.map((med) => {
                        const totalVal = Math.round(med.stock * med.unitPrice);
                        return (
                          <tr key={med.id}>
                            <td>
                              <strong style={{ color: "#0f172a" }}>{med.name}</strong>
                              <div style={{ fontSize: "11px", color: "#64748b" }}>ID: {med.id}</div>
                            </td>
                            <td>
                              <span style={{ fontSize: "12px", color: "#475569" }}>{med.category}</span>
                            </td>
                            <td>
                              <span style={{ fontSize: "12px", fontWeight: "600", color: med.storageType.includes("Cold") ? "#0284c7" : "#475569" }}>
                                {med.storageType}
                              </span>
                            </td>
                            <td>
                              <span style={{ fontSize: "12px", fontWeight: "700", color: "#334155" }}>{med.batchNo}</span>
                              <div style={{ fontSize: "11px", color: "#64748b" }}>Exp: {med.expDate}</div>
                            </td>
                            <td>
                              <strong style={{ fontSize: "13.5px", color: med.stock < med.minLevel ? "#ef4444" : "#0f172a" }}>
                                {med.stock.toLocaleString()} {med.unit}
                              </strong>
                              {med.stock < med.minLevel && (
                                <span style={{ display: "block", fontSize: "10.5px", color: "#ef4444", fontWeight: "700" }}>Below Min Threshold</span>
                              )}
                            </td>
                            <td>
                              <span style={{ fontSize: "13px", color: "#475569" }}>₹{med.unitPrice.toFixed(2)}</span>
                            </td>
                            <td>
                              <strong style={{ fontSize: "13px", color: "#059669" }}>₹{totalVal.toLocaleString()}</strong>
                            </td>
                            <td style={{ textAlign: "right" }}>
                              <span
                                className="status-badge"
                                style={{
                                  backgroundColor: med.status.includes("Critical") ? "#fee2e2" : med.status.includes("Warning") ? "#fef3c7" : "#d1fae5",
                                  color: med.status.includes("Critical") ? "#dc2626" : med.status.includes("Warning") ? "#b45309" : "#047857",
                                  fontSize: "11px"
                                }}
                              >
                                {med.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="8" style={{ textAlign: "center", padding: "24px", color: "#64748b" }}>
                          No matching medicine stock items found in this warehouse.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="modal-footer" style={{ padding: "16px 24px", backgroundColor: "#f8fafc", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: "12.5px", color: "#64748b" }}>
                Showing <strong>{filteredWhStock.length}</strong> medicine batches in <strong>{selectedWarehouseForDetails.name}</strong>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className="btn-secondary"
                  onClick={() => triggerToast("Inventory PDF Export", `Stock ledger PDF downloaded for ${selectedWarehouseForDetails.name}`, "success")}
                >
                  <Icon name="file-text" /> Export Stock PDF
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Edit / Create Warehouse Modal */}
      {isModalOpen && (
        <div className="modal-overlay active">
          <div className="modal-card" style={{ maxWidth: "560px" }}>
            <div className="modal-header">
              <div className="title-section">
                <Icon name="hospital" className="header-icon" />
                <div>
                  <h3>{editingWarehouse ? `Edit Hub (${editingWarehouse.code})` : "Create Warehouse Hub"}</h3>
                  <p>District Drug Warehouse capacity & operational metrics</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setIsModalOpen(false)}>
                <Icon name="x" />
              </button>
            </div>
            <form onSubmit={handleSaveWarehouse}>
              <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Warehouse Name</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Jaipur Central DDW"
                    />
                  </div>
                  <div className="form-group">
                    <label>Warehouse Code</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="e.g. DDW-JPR-01"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>District</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      placeholder="e.g. Jaipur"
                    />
                  </div>
                  <div className="form-group">
                    <label>Operational Status</label>
                    <div className="select-wrapper">
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        <option value="Active">Active</option>
                        <option value="Maintenance">Maintenance</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Physical Address</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. VKI Industrial Area Zone 4, Jaipur"
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Manager Name</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.manager}
                      onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                      placeholder="e.g. Vikram Rathore"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98290-00000"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px" }}>
                  <div className="form-group">
                    <label>Capacity</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.totalCapacity}
                      onChange={(e) => setFormData({ ...formData, totalCapacity: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Current Stock</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.currentStock}
                      onChange={(e) => setFormData({ ...formData, currentStock: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Cold Units</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.coldChainUnits}
                      onChange={(e) => setFormData({ ...formData, coldChainUnits: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Fleet Vans</label>
                    <input
                      type="number"
                      required
                      className="form-control"
                      value={formData.totalVehicles}
                      onChange={(e) => setFormData({ ...formData, totalVehicles: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Icon name="check-circle" /> Save Warehouse
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
