import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function OrderDeliveryMonitoring({ indents, fleet, triggerToast }) {
  const [activeFilter, setActiveFilter] = useState("all"); // "all", "pending", "active", "delayed", "completed"

  const filteredOrders = indents.filter(item => {
    if (activeFilter === "pending") return item.status === "Pending" || item.status === "Approved";
    if (activeFilter === "active") return item.status === "In Transit" || item.status === "Dispatched";
    if (activeFilter === "delayed") return item.status === "In Transit" && item.eta.includes("Delay");
    if (activeFilter === "completed") return item.status === "Delivered";
    return true;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>📦</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Order & Delivery Monitoring Console</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Requisition Approvals, Active Logistics Dispatches, Delayed Shipments & Proof of Deliveries
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="tabs-container" style={{ borderBottom: "2px solid #e2e8f0" }}>
        {[
          { key: "all", label: "All Orders", count: indents.length },
          { key: "pending", label: "⏳ Pending Orders", count: indents.filter(i => i.status === "Pending" || i.status === "Approved").length },
          { key: "active", label: "🚛 Active Deliveries", count: indents.filter(i => i.status === "In Transit" || i.status === "Dispatched").length },
          { key: "delayed", label: "⚠️ Delayed Deliveries", count: indents.filter(i => i.status === "In Transit" && i.eta.includes("Delay")).length },
          { key: "completed", label: "✅ Completed Deliveries", count: indents.filter(i => i.status === "Delivered").length }
        ].map(tab => (
          <button
            key={tab.key}
            className={`tab-btn ${activeFilter === tab.key ? "active" : ""}`}
            onClick={() => setActiveFilter(tab.key)}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="portal-card" style={{ padding: 0 }}>
        <div className="table-responsive">
          <table className="indent-table">
            <thead>
              <tr>
                <th>Order & Indent ID</th>
                <th>Destination Facility</th>
                <th>Status</th>
                <th>Vehicle & Driver</th>
                <th>ETA & Cold Chain</th>
                <th>Medicines</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                    No orders match the selected filter criterion.
                  </td>
                </tr>
              ) : (
                filteredOrders.map(ord => (
                  <tr key={ord.id}>
                    <td>
                      <strong style={{ fontSize: "14px", color: "#0f172a" }}>{ord.orderNo || ord.id}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>Raised: {ord.date}</div>
                    </td>
                    <td>
                      <strong style={{ fontSize: "13.5px", color: "#334155" }}>{ord.facility}</strong>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{ord.district}</div>
                    </td>
                    <td>
                      <span className="status-badge" style={{
                        backgroundColor: ord.status === "Delivered" ? "#d1fae5" : (ord.status === "In Transit" ? "#e0f2fe" : "#fef3c7"),
                        color: ord.status === "Delivered" ? "#047857" : (ord.status === "In Transit" ? "#0284c7" : "#b45309"),
                        fontWeight: "700"
                      }}>
                        ● {ord.status}
                      </span>
                    </td>
                    <td style={{ fontSize: "12.5px" }}>
                      <div>{ord.vehicleNo || "Awaiting Carrier"}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>Driver: {ord.driverName || "N/A"}</div>
                    </td>
                    <td style={{ fontSize: "12.5px" }}>
                      <div>⏱️ {ord.eta}</div>
                      <div style={{ fontSize: "11px", color: "#047857", fontWeight: "bold" }}>❄️ {ord.temperature || "Normal"}</div>
                    </td>
                    <td style={{ fontSize: "13px", fontWeight: "600" }}>
                      {ord.medicines.length} Medicine Items
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn-action-view" onClick={() => triggerToast("Order Inspected", `Viewing order details for ${ord.orderNo}`, "info")}>
                        Inspect Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
