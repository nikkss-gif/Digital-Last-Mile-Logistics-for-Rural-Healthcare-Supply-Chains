import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function DeliveryManagement({
  fleet,
  setFleet,
  indents,
  setIndents,
  setVerifyReceiptItem,
  triggerToast
}) {
  const [activeTab, setActiveTab] = useState("shipments");
  
  const [selectedIndentId, setSelectedIndentId] = useState(indents.find(i => i.status === "Approved" || i.status === "Pending")?.id || "");
  const [assignVehicleId, setAssignVehicleId] = useState(fleet[0]?.id || "");
  const [assignEta, setAssignEta] = useState("Today, 5:00 PM");

  const pendingAssignments = indents.filter(i => i.status === "Approved" || i.status === "Packed" || i.status === "Pending");
  const activeShipments = indents.filter(i => i.status === "Dispatched" || i.status === "In Transit" || i.status === "Delivered");

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    if (!selectedIndentId) {
      triggerToast("Selection Missing", "Please select an indent order to dispatch.", "warning");
      return;
    }

    const selectedVehicle = fleet.find(v => v.id === assignVehicleId);
    
    setIndents(prev => prev.map(ind => {
      if (ind.id === selectedIndentId) {
        return {
          ...ind,
          status: "In Transit",
          trackingStep: 5,
          vehicleNo: selectedVehicle ? `${selectedVehicle.registration} (${selectedVehicle.type})` : "Cold Chain Vehicle",
          driverName: selectedVehicle ? selectedVehicle.driver : "Assigned Driver",
          driverPhone: selectedVehicle ? selectedVehicle.phone : "+91 98290-00000",
          eta: assignEta,
          temperature: selectedVehicle ? selectedVehicle.currentTemp : "3.8 °C",
          trackingTimeline: [
            ...ind.trackingTimeline,
            { title: "Dispatched & In Transit", desc: `Assigned vehicle ${selectedVehicle?.registration} with driver ${selectedVehicle?.driver}.`, time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), done: true }
          ]
        };
      }
      return ind;
    }));

    setFleet(prev => prev.map(v => {
      if (v.id === assignVehicleId) {
        return {
          ...v,
          status: "Active in Transit",
          activeOrder: selectedIndentId,
          eta: assignEta
        };
      }
      return v;
    }));

    triggerToast("Fleet Dispatched", `Order ${selectedIndentId} assigned to vehicle ${selectedVehicle?.registration}.`, "success");
    setActiveTab("shipments");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🚚</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Delivery & Fleet Dispatch Console</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Dispatch Logistics, Carrier Vehicle Assignment, Route ETAs & POD Receipt Verification
            </p>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              className={`tab-btn ${activeTab === "shipments" ? "active" : ""}`}
              onClick={() => setActiveTab("shipments")}
            >
              <Icon name="truck" /> Active Shipments ({activeShipments.length})
            </button>
            <button
              className={`tab-btn ${activeTab === "assign" ? "active" : ""}`}
              onClick={() => setActiveTab("assign")}
            >
              <Icon name="user-check" /> Assign Vehicle
            </button>
            <button
              className={`tab-btn ${activeTab === "fleet" ? "active" : ""}`}
              onClick={() => setActiveTab("fleet")}
            >
              <Icon name="archive" /> Fleet Pool ({fleet.length})
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: ACTIVE SHIPMENTS */}
      {activeTab === "shipments" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Order & Indent ID</th>
                  <th>Destination Center</th>
                  <th>Assigned Vehicle</th>
                  <th>Driver Name & Contact</th>
                  <th>Delivery ETA</th>
                  <th>Cold Chain Temp</th>
                  <th>Status</th>
                  <th style={{ textAlign: "right" }}>POD Verification</th>
                </tr>
              </thead>
              <tbody>
                {activeShipments.map(ship => (
                  <tr key={ship.id}>
                    <td>
                      <strong style={{ fontSize: "14px", color: "#0284c7" }}>#{ship.orderNo || ship.id}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{ship.id}</div>
                    </td>
                    <td><strong style={{ fontSize: "13.5px", color: "#0f172a" }}>{ship.facility}</strong></td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0369a1" }}>
                        {ship.vehicleNo}
                      </span>
                    </td>
                    <td>
                      <strong style={{ fontSize: "13px" }}>{ship.driverName}</strong>
                      <div style={{ fontSize: "11px", color: "#0284c7" }}>{ship.driverPhone}</div>
                    </td>
                    <td style={{ fontWeight: "700", fontSize: "13px" }}>{ship.eta}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: "#d1fae5", color: "#047857", fontWeight: "700" }}>
                        ❄️ {ship.temperature}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${ship.status.toLowerCase()}`}>
                        {ship.status}
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button
                        className="btn-action-view"
                        onClick={() => setVerifyReceiptItem({
                          id: ship.id,
                          indentId: ship.id,
                          date: ship.date,
                          source: "Jaipur Central DDW",
                          status: ship.status === "Delivered" ? "Verified" : "Pending Verification",
                          temperature: ship.temperature,
                          eta: ship.eta,
                          medicines: ship.medicines
                        })}
                      >
                        <Icon name="check-square" />
                        <span>{ship.status === "Delivered" ? "POD Verified" : "Verify POD"}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ASSIGN VEHICLE */}
      {activeTab === "assign" && (
        <div className="portal-card" style={{ padding: "28px", maxWidth: "640px", margin: "0 auto", width: "100%" }}>
          <h3 style={{ fontSize: "17px", fontWeight: "700", marginBottom: "16px", color: "#0f172a" }}>Dispatch Assignment Form</h3>
          
          <form onSubmit={handleAssignSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="form-group">
              <label>Select Approved Indent Requisition</label>
              <div className="select-wrapper">
                <select value={selectedIndentId} onChange={(e) => setSelectedIndentId(e.target.value)} required style={{ width: "100%" }}>
                  {pendingAssignments.length === 0 ? (
                    <option value="">No pending indents requiring vehicle assignment</option>
                  ) : (
                    pendingAssignments.map(ind => (
                      <option key={ind.id} value={ind.id}>
                        Indent #{ind.id} — {ind.facility} ({ind.medicines.length} Items)
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Select Carrier Vehicle & Driver</label>
              <div className="select-wrapper">
                <select value={assignVehicleId} onChange={(e) => setAssignVehicleId(e.target.value)} required style={{ width: "100%" }}>
                  {fleet.map(veh => (
                    <option key={veh.id} value={veh.id}>
                      {veh.registration} — {veh.type} (Driver: {veh.driver}, Temp: {veh.currentTemp})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Estimated Delivery Time (ETA)</label>
              <input
                type="text"
                className="form-control"
                value={assignEta}
                onChange={(e) => setAssignEta(e.target.value)}
                placeholder="e.g. Today, 5:30 PM (2 hrs away)"
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: "12px" }}>
              <Icon name="send" /> Dispatch Fleet & Update Amazon Tracking
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: FLEET POOL */}
      {activeTab === "fleet" && (
        <div className="portal-card" style={{ padding: 0 }}>
          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Vehicle Reg No</th>
                  <th>Vehicle Type & Capacity</th>
                  <th>Assigned Driver</th>
                  <th>Driver Contact</th>
                  <th>Cold Chain Temp</th>
                  <th>Current Status</th>
                  <th>Route Coverage</th>
                </tr>
              </thead>
              <tbody>
                {fleet.map(veh => (
                  <tr key={veh.id}>
                    <td><strong style={{ fontFamily: "monospace", fontSize: "13px", color: "#0f172a" }}>{veh.registration}</strong></td>
                    <td>{veh.type} ({veh.capacity})</td>
                    <td><strong style={{ fontSize: "13px" }}>{veh.driver}</strong></td>
                    <td style={{ color: "#0284c7", fontSize: "13px" }}>{veh.phone}</td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: "#d1fae5", color: "#047857", fontWeight: "700" }}>
                        ❄️ {veh.currentTemp}
                      </span>
                    </td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: veh.status.includes("Transit") ? "#dbeafe" : "#f1f5f9", color: veh.status.includes("Transit") ? "#1d4ed8" : "#475569" }}>
                        {veh.status}
                      </span>
                    </td>
                    <td style={{ fontSize: "12.5px", color: "#64748b" }}>{veh.route}</td>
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
