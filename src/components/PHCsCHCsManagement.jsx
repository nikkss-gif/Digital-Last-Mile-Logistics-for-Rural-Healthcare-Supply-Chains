import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function PHCsCHCsManagement({ triggerToast }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedFacility, setSelectedFacility] = useState(null);

  const initialFacilities = [
    {
      id: "PHC-101",
      name: "PHC Kalyanpur",
      type: "PHC",
      district: "Jaipur Rural",
      assignedDDW: "Jaipur Central DDW",
      inCharge: "Dr. Rajesh Meena",
      phone: "+91 98290 12345",
      bedCapacity: "10 Beds",
      stockLevel: 84,
      stockStatus: "Optimal",
      coldChainTemp: "3.2°C",
      coldChainStatus: "Normal",
      activeIndent: "ORD-2026-07-9921 (In Transit)",
      lastDelivery: "24 Jul 2026",
      topMedicines: [
        { name: "Paracetamol 500mg", qty: "4,500 units", status: "Adequate" },
        { name: "ORS Powder 21.8g", qty: "3,200 packs", status: "Adequate" },
        { name: "Amoxicillin 250mg", qty: "850 units", status: "Low" }
      ]
    },
    {
      id: "CHC-204",
      name: "CHC Chomu",
      type: "CHC",
      district: "Jaipur Rural",
      assignedDDW: "Jaipur Central DDW",
      inCharge: "Dr. Sunita Sharma",
      phone: "+91 94140 67890",
      bedCapacity: "30 Beds",
      stockLevel: 92,
      stockStatus: "Optimal",
      coldChainTemp: "2.8°C",
      coldChainStatus: "Normal",
      activeIndent: "ORD-2026-07-9918 (Approved)",
      lastDelivery: "25 Jul 2026",
      topMedicines: [
        { name: "Metformin 500mg", qty: "6,000 units", status: "Adequate" },
        { name: "Amlodipine 5mg", qty: "2,400 units", status: "Adequate" },
        { name: "Ciprofloxacin 500mg", qty: "1,800 units", status: "Adequate" }
      ]
    },
    {
      id: "PHC-108",
      name: "PHC Sangeet",
      type: "PHC",
      district: "Jodhpur",
      assignedDDW: "Jodhpur DDW Hub",
      inCharge: "Dr. Vikram Rathore",
      phone: "+91 97821 45678",
      bedCapacity: "6 Beds",
      stockLevel: 32,
      stockStatus: "Critical Low",
      coldChainTemp: "4.1°C",
      coldChainStatus: "Normal",
      activeIndent: "ORD-2026-07-9840 (Pending Approval)",
      lastDelivery: "18 Jul 2026",
      topMedicines: [
        { name: "Paracetamol 500mg", qty: "350 units", status: "Critical" },
        { name: "ORS Powder 21.8g", qty: "120 packs", status: "Critical" },
        { name: "Azithromycin 500mg", qty: "90 units", status: "Low" }
      ]
    },
    {
      id: "CHC-305",
      name: "CHC Amer",
      type: "CHC",
      district: "Jaipur Urban",
      assignedDDW: "Jaipur Central DDW",
      inCharge: "Dr. Ananya Verma",
      phone: "+91 96362 89012",
      bedCapacity: "50 Beds",
      stockLevel: 88,
      stockStatus: "Optimal",
      coldChainTemp: "3.5°C",
      coldChainStatus: "Normal",
      activeIndent: "None (Fulfilled)",
      lastDelivery: "26 Jul 2026",
      topMedicines: [
        { name: "Insulin Regular 100IU", qty: "450 vials", status: "Adequate" },
        { name: "Tetanus Toxoid 0.5ml", qty: "1,200 ampoules", status: "Adequate" },
        { name: "Diclofenac 50mg", qty: "3,500 units", status: "Adequate" }
      ]
    },
    {
      id: "PHC-112",
      name: "PHC Mandore",
      type: "PHC",
      district: "Jodhpur",
      assignedDDW: "Jodhpur DDW Hub",
      inCharge: "Dr. Rameshwar Bishnoi",
      phone: "+91 95874 32109",
      bedCapacity: "8 Beds",
      stockLevel: 65,
      stockStatus: "Moderate",
      coldChainTemp: "3.8°C",
      coldChainStatus: "Normal",
      activeIndent: "ORD-2026-07-9875 (Dispatched)",
      lastDelivery: "22 Jul 2026",
      topMedicines: [
        { name: "Paracetamol 500mg", qty: "2,100 units", status: "Adequate" },
        { name: "Cetirizine 10mg", qty: "1,500 units", status: "Adequate" },
        { name: "Zinc Sulphate 20mg", qty: "800 packs", status: "Moderate" }
      ]
    },
    {
      id: "CHC-402",
      name: "CHC Udaipur Rural",
      type: "CHC",
      district: "Udaipur",
      assignedDDW: "Udaipur DDW Hub",
      inCharge: "Dr. Harish Vyas",
      phone: "+91 94601 78901",
      bedCapacity: "40 Beds",
      stockLevel: 45,
      stockStatus: "Low Stock",
      coldChainTemp: "4.8°C",
      coldChainStatus: "Warning",
      activeIndent: "ORD-2026-07-9890 (In Transit)",
      lastDelivery: "20 Jul 2026",
      topMedicines: [
        { name: "Snake Venom Antiserum", qty: "15 vials", status: "Low" },
        { name: "Rabies Vaccine 2.5IU", qty: "25 doses", status: "Low" },
        { name: "ORS Powder 21.8g", qty: "950 packs", status: "Moderate" }
      ]
    }
  ];

  const filteredFacilities = initialFacilities.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.inCharge.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = districtFilter === "all" || item.district === districtFilter;
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    const matchesStatus = statusFilter === "all" || item.stockStatus.toLowerCase().includes(statusFilter.toLowerCase());
    return matchesSearch && matchesDistrict && matchesType && matchesStatus;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🏥</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>PHCs & CHCs Health Facility Hub</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Primary Health Centres (PHCs) & Community Health Centres (CHCs) Stock Buffer, Cold Chain Integrity & Telematics
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button className="btn-primary" style={{ width: "auto", padding: "10px 18px" }} onClick={() => triggerToast("Requisition Alert", "New emergency requisition raised for remote PHC.", "info")}>
              <Icon name="plus-circle" /> Raise Emergency Indent
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="summary-cards">
        <div className="summary-card" style={{ borderTop: "4px solid #0284c7" }}>
          <div className="card-icon total" style={{ backgroundColor: "rgba(2, 132, 199, 0.1)", color: "#0284c7" }}><Icon name="hospital" /></div>
          <div className="card-info">
            <span className="card-label">Connected Health Facilities</span>
            <div className="card-value" style={{ color: "#0284c7" }}>2,450+</div>
            <span className="card-subtext success">1,820 PHCs | 630 CHCs</span>
          </div>
        </div>

        <div className="summary-card" style={{ borderTop: "4px solid #10b981" }}>
          <div className="card-icon approved" style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#10b981" }}><Icon name="check-circle" /></div>
          <div className="card-info">
            <span className="card-label">Stock SLA Compliance</span>
            <div className="card-value" style={{ color: "#10b981" }}>96.8%</div>
            <span className="card-subtext success">Optimal Buffer Levels</span>
          </div>
        </div>

        <div className="summary-card" style={{ borderTop: "4px solid #8b5cf6" }}>
          <div className="card-icon fulfilled" style={{ backgroundColor: "rgba(139, 92, 246, 0.1)", color: "#8b5cf6" }}><Icon name="thermometer" /></div>
          <div className="card-info">
            <span className="card-label">Cold Chain Integrity</span>
            <div className="card-value" style={{ color: "#8b5cf6" }}>99.2%</div>
            <span className="card-subtext primary">Avg Temp: 3.4°C</span>
          </div>
        </div>

        <div className="summary-card" style={{ borderTop: "4px solid #ef4444" }}>
          <div className="card-icon pending" style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444" }}><Icon name="alert-triangle" /></div>
          <div className="card-info">
            <span className="card-label">Critical Low Facilities</span>
            <div className="card-value" style={{ color: "#ef4444" }}>3 PHCs</div>
            <span className="card-subtext warning">Action Required Immediately</span>
          </div>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="portal-card" style={{ padding: "18px 24px" }}>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          
          <div style={{ flex: 1, minWidth: "260px" }}>
            <div className="search-box">
              <Icon name="search" />
              <input
                type="text"
                placeholder="Search PHC/CHC by name, ID, or Medical Officer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            
            <div className="select-wrapper">
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                <option value="all">All Types (PHC & CHC)</option>
                <option value="PHC">Primary Health Centres (PHC)</option>
                <option value="CHC">Community Health Centres (CHC)</option>
              </select>
            </div>

            <div className="select-wrapper">
              <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)}>
                <option value="all">All Districts</option>
                <option value="Jaipur Rural">Jaipur Rural</option>
                <option value="Jaipur Urban">Jaipur Urban</option>
                <option value="Jodhpur">Jodhpur</option>
                <option value="Udaipur">Udaipur</option>
              </select>
            </div>

            <div className="select-wrapper">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All Stock Statuses</option>
                <option value="optimal">Optimal Stock</option>
                <option value="critical">Critical / Low Stock</option>
              </select>
            </div>

          </div>

        </div>
      </div>

      {/* Facilities Data Table */}
      <div className="portal-card" style={{ padding: 0 }}>
        <div className="table-responsive">
          <table className="indent-table">
            <thead>
              <tr>
                <th>Facility Name & ID</th>
                <th>Facility Type</th>
                <th>District & Assigned DDW</th>
                <th>Medical Officer</th>
                <th>Stock Level Buffer</th>
                <th>Cold Chain (ILR)</th>
                <th>Active Indent Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFacilities.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                    No health facilities match the selected search criteria.
                  </td>
                </tr>
              ) : (
                filteredFacilities.map(fac => (
                  <tr key={fac.id}>
                    <td>
                      <strong style={{ fontSize: "14px", color: "#0f172a" }}>{fac.name}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>ID: {fac.id}</div>
                    </td>
                    <td>
                      <span className="status-badge" style={{
                        backgroundColor: fac.type === "CHC" ? "#e0f2fe" : "#f0fdf4",
                        color: fac.type === "CHC" ? "#0284c7" : "#166534",
                        fontWeight: "700"
                      }}>
                        {fac.type === "CHC" ? "🏥 CHC (Community)" : "🩺 PHC (Primary)"}
                      </span>
                    </td>
                    <td>
                      <strong style={{ fontSize: "13px", color: "#334155" }}>{fac.district}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>Hub: {fac.assignedDDW}</div>
                    </td>
                    <td>
                      <strong style={{ fontSize: "13px", color: "#0f172a" }}>{fac.inCharge}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{fac.phone}</div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ flex: 1, height: "8px", backgroundColor: "#e2e8f0", borderRadius: "4px", overflow: "hidden", minWidth: "60px" }}>
                          <div style={{
                            width: `${fac.stockLevel}%`,
                            height: "100%",
                            backgroundColor: fac.stockLevel > 70 ? "#10b981" : (fac.stockLevel > 40 ? "#f59e0b" : "#ef4444"),
                            borderRadius: "4px"
                          }} />
                        </div>
                        <span style={{ fontSize: "12.5px", fontWeight: "700", color: fac.stockLevel > 70 ? "#047857" : (fac.stockLevel > 40 ? "#b45309" : "#b91c1c") }}>
                          {fac.stockLevel}%
                        </span>
                      </div>
                      <div style={{ fontSize: "11px", color: fac.stockLevel > 70 ? "#047857" : "#b91c1c", fontWeight: "600", marginTop: "2px" }}>
                        ● {fac.stockStatus}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: "13px", fontWeight: "700", color: "#0284c7" }}>
                        ❄️ {fac.coldChainTemp}
                      </div>
                      <div style={{ fontSize: "11px", color: fac.coldChainStatus === "Normal" ? "#047857" : "#b45309" }}>
                        {fac.coldChainStatus}
                      </div>
                    </td>
                    <td>
                      <span className="status-badge" style={{
                        backgroundColor: fac.activeIndent.includes("In Transit") ? "#e0f2fe" : (fac.activeIndent.includes("Approved") ? "#d1fae5" : "#fef3c7"),
                        color: fac.activeIndent.includes("In Transit") ? "#0284c7" : (fac.activeIndent.includes("Approved") ? "#047857" : "#b45309"),
                        fontWeight: "600",
                        fontSize: "11.5px"
                      }}>
                        {fac.activeIndent}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn-action-view"
                        onClick={() => setSelectedFacility(fac)}
                      >
                        View Facility Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Facility Inspector Modal */}
      {selectedFacility && (
        <div className="modal-overlay active">
          <div className="modal-card" style={{ maxWidth: "600px", width: "100%", padding: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", borderBottom: "1px solid #e2e8f0", paddingBottom: "14px" }}>
              <div>
                <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0284c7", fontWeight: "700", marginBottom: "6px", display: "inline-block" }}>
                  {selectedFacility.id} • {selectedFacility.type}
                </span>
                <h3 style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a" }}>{selectedFacility.name}</h3>
                <p style={{ fontSize: "12.5px", color: "#64748b" }}>{selectedFacility.district} • {selectedFacility.assignedDDW}</p>
              </div>
              <button
                style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#64748b" }}
                onClick={() => setSelectedFacility(null)}
              >
                ✕
              </button>
            </div>

            {/* Officer & Capacity Specs */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px", backgroundColor: "#f8fafc", padding: "16px", borderRadius: "12px" }}>
              <div>
                <div style={{ fontSize: "11.5px", color: "#64748b" }}>In-Charge Medical Officer</div>
                <strong style={{ fontSize: "13.5px", color: "#0f172a" }}>{selectedFacility.inCharge}</strong>
                <div style={{ fontSize: "11.5px", color: "#0284c7" }}>{selectedFacility.phone}</div>
              </div>
              <div>
                <div style={{ fontSize: "11.5px", color: "#64748b" }}>Bed & Cold Storage Capacity</div>
                <strong style={{ fontSize: "13.5px", color: "#0f172a" }}>{selectedFacility.bedCapacity}</strong>
                <div style={{ fontSize: "11.5px", color: "#047857" }}>ILR Status: ❄️ {selectedFacility.coldChainTemp} ({selectedFacility.coldChainStatus})</div>
              </div>
            </div>

            {/* Top Medicine Stock Breakdown */}
            <h4 style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "12px" }}>
              💊 Critical Medicine Stock Inventory Breakdown
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              {selectedFacility.topMedicines.map((med, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
                  <div>
                    <strong style={{ fontSize: "13px", color: "#334155" }}>{med.name}</strong>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Current Stock: {med.qty}</div>
                  </div>
                  <span className="status-badge" style={{
                    backgroundColor: med.status === "Critical" ? "#fee2e2" : (med.status === "Low" ? "#fef3c7" : "#d1fae5"),
                    color: med.status === "Critical" ? "#b91c1c" : (med.status === "Low" ? "#b45309" : "#047857"),
                    fontWeight: "700"
                  }}>
                    {med.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button
                className="btn-secondary"
                style={{ width: "auto" }}
                onClick={() => setSelectedFacility(null)}
              >
                Close Inspector
              </button>
              <button
                className="btn-primary"
                style={{ width: "auto" }}
                onClick={() => {
                  triggerToast("Emergency Dispatch Initiated", `Emergency dispatch queued for ${selectedFacility.name}.`, "success");
                  setSelectedFacility(null);
                }}
              >
                <Icon name="truck" /> Dispatch Emergency Supplies
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
