import React from 'react';
import Icon from './Icon.jsx';

export default function DashboardOverview({
  counters = {},
  indents = [],
  expiries = [],
  medicines = [],
  setActiveView,
  setSelectedIndentForTracking,
  setCreateModalOpen,
  setActiveDetailId,
  setDetailModalOpen,
  triggerToast
}) {
  const inTransitOrder = indents.find(i => i.status === "In Transit") || indents[0];

  const totalIndents = indents.length || 18;
  const pendingIndents = counters?.pending ?? indents.filter(i => i.status === "Pending").length;
  const inTransitShipments = counters?.dispatched ?? indents.filter(i => i.status === "Dispatched" || i.status === "In Transit").length;

  const handleQuickAction = (actionName, targetView) => {
    if (setActiveView) setActiveView(targetView);
    triggerToast("Quick Navigation", `Navigated to ${actionName} section.`, "info");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Executive Command Center Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", width: "100%" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🏛️</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a", margin: 0 }}>
                SwasthSetu Executive Supply Chain Command Center
              </h2>
            </div>
            <p style={{ fontSize: "13px", color: "#475569", marginTop: "6px", margin: 0 }}>
              Government of Rajasthan • RMSCL Central Logistics Division • Real-Time Telematics & AI Logistics Monitoring
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {setCreateModalOpen && (
              <button className="btn-primary" style={{ width: "auto", margin: 0, padding: "10px 18px", fontSize: "13px" }} onClick={() => setCreateModalOpen(true)}>
                <Icon name="plus-circle" /> Raise Indent
              </button>
            )}
            <button className="btn-secondary" style={{ width: "auto", margin: 0, padding: "10px 16px", fontSize: "13px" }} onClick={() => handleQuickAction("AI Route GPS", "ai-routes")}>
              <Icon name="truck" /> Track Fleet GPS
            </button>
          </div>
        </div>
      </div>

      {/* 6 Executive KPI Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
        <div className="portal-card interactive" style={{ padding: "18px 20px", borderLeft: "4px solid #0284c7", cursor: "pointer" }} onClick={() => setActiveView && setActiveView("indents")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#0369a1", fontWeight: "700" }}>Total Indents</span>
            <Icon name="file-text" style={{ color: "#0284c7", width: "18px", height: "18px" }} />
          </div>
          <strong style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", display: "block", marginTop: "6px" }}>{totalIndents}</strong>
          <span style={{ fontSize: "11px", color: "#10b981", fontWeight: "700", marginTop: "2px", display: "block" }}>12 Active Today</span>
        </div>

        <div className="portal-card interactive" style={{ padding: "18px 20px", borderLeft: "4px solid #f59e0b", cursor: "pointer" }} onClick={() => setActiveView && setActiveView("indents")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#b45309", fontWeight: "700" }}>Pending Approvals</span>
            <Icon name="clock" style={{ color: "#f59e0b", width: "18px", height: "18px" }} />
          </div>
          <strong style={{ fontSize: "24px", fontWeight: "800", color: "#d97706", display: "block", marginTop: "6px" }}>{pendingIndents}</strong>
          <span style={{ fontSize: "11px", color: "#d97706", fontWeight: "700", marginTop: "2px", display: "block" }}>Action Required</span>
        </div>

        <div className="portal-card interactive" style={{ padding: "18px 20px", borderLeft: "4px solid #10b981", cursor: "pointer" }} onClick={() => setActiveView && setActiveView("delivery")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#166534", fontWeight: "700" }}>Shipments In Transit</span>
            <Icon name="truck" style={{ color: "#10b981", width: "18px", height: "18px" }} />
          </div>
          <strong style={{ fontSize: "24px", fontWeight: "800", color: "#059669", display: "block", marginTop: "6px" }}>{inTransitShipments}</strong>
          <span style={{ fontSize: "11px", color: "#059669", fontWeight: "700", marginTop: "2px", display: "block" }}>100% GPS Telematic</span>
        </div>

        <div className="portal-card interactive" style={{ padding: "18px 20px", borderLeft: "4px solid #ef4444", cursor: "pointer" }} onClick={() => setActiveView && setActiveView("expiry")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#b91c1c", fontWeight: "700" }}>Near-Expiry Alerts</span>
            <Icon name="alert-triangle" style={{ color: "#ef4444", width: "18px", height: "18px" }} />
          </div>
          <strong style={{ fontSize: "24px", fontWeight: "800", color: "#ef4444", display: "block", marginTop: "6px" }}>{expiries.length} Batches</strong>
          <span style={{ fontSize: "11px", color: "#ef4444", fontWeight: "700", marginTop: "2px", display: "block" }}>FEFO Action Needed</span>
        </div>

        <div className="portal-card interactive" style={{ padding: "18px 20px", borderLeft: "4px solid #7c3aed", cursor: "pointer" }} onClick={() => setActiveView && setActiveView("warehouses")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#6d28d9", fontWeight: "700" }}>Connected Facilities</span>
            <Icon name="hospital" style={{ color: "#7c3aed", width: "18px", height: "18px" }} />
          </div>
          <strong style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", display: "block", marginTop: "6px" }}>2,450+</strong>
          <span style={{ fontSize: "11px", color: "#7c3aed", fontWeight: "700", marginTop: "2px", display: "block" }}>33 District Hubs</span>
        </div>

        <div className="portal-card interactive" style={{ padding: "18px 20px", borderLeft: "4px solid #0284c7", cursor: "pointer" }} onClick={() => setActiveView && setActiveView("analytics-reports")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#0369a1", fontWeight: "700" }}>Cold Chain Compliance</span>
            <Icon name="thermometer" style={{ color: "#0284c7", width: "18px", height: "18px" }} />
          </div>
          <strong style={{ fontSize: "24px", fontWeight: "800", color: "#0284c7", display: "block", marginTop: "6px" }}>99.4%</strong>
          <span style={{ fontSize: "11px", color: "#10b981", fontWeight: "700", marginTop: "2px", display: "block" }}>2°C – 8°C Maintained</span>
        </div>
      </div>

      {/* Order Tracker Spotlight Widget with Stepper Progress Bar */}
      {inTransitOrder && (
        <div className="portal-card" style={{ padding: "24px" }}>
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0284c7", fontWeight: "700" }}>
                📍 Active In-Transit Shipment
              </span>
              <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", margin: 0 }}>
                Order #{inTransitOrder.orderNo || inTransitOrder.id} — {inTransitOrder.facility}
              </h3>
            </div>

            {setSelectedIndentForTracking && setActiveView && (
              <button className="btn-secondary" style={{ width: "auto", fontSize: "12.5px", padding: "6px 14px", margin: 0 }} onClick={() => { setSelectedIndentForTracking(inTransitOrder); setActiveView("tracking"); }}>
                Full Screen Tracking <Icon name="arrow-right" />
              </button>
            )}
          </div>

          {/* Stepper Progress Bar with Connecting Line */}
          <div style={{ margin: "24px 0 28px 0", position: "relative" }}>
            <div style={{ position: "absolute", top: "19px", left: "8%", right: "8%", height: "3px", backgroundColor: "#e2e8f0", zIndex: 1 }}></div>
            <div style={{
              position: "absolute",
              top: "19px",
              left: "8%",
              width: `${Math.max(0, (((inTransitOrder.trackingStep || 5) - 1) / 5) * 84)}%`,
              height: "3px",
              backgroundColor: "#0284c7",
              zIndex: 1,
              transition: "width 0.4s ease"
            }}></div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "8px", position: "relative", zIndex: 2, textAlign: "center" }}>
              {[
                { stage: 1, label: "Order Created", icon: "clipboard-list" },
                { stage: 2, label: "Approved", icon: "check-circle-2" },
                { stage: 3, label: "Packed", icon: "box" },
                { stage: 4, label: "Dispatched", icon: "send" },
                { stage: 5, label: "In Transit", icon: "truck" },
                { stage: 6, label: "Delivered", icon: "shield-check" }
              ].map((step) => {
                const isPassed = (inTransitOrder.trackingStep || 5) >= step.stage;
                const isCurrent = (inTransitOrder.trackingStep || 5) === step.stage;
                return (
                  <div key={step.stage}>
                    <div style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      backgroundColor: isPassed ? "#0284c7" : "#ffffff",
                      border: isPassed ? "2px solid #0284c7" : "2px solid #cbd5e1",
                      color: isPassed ? "#ffffff" : "#94a3b8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 8px auto",
                      fontWeight: "600",
                      boxShadow: isCurrent ? "0 0 0 5px rgba(2, 132, 199, 0.18)" : "0 2px 4px rgba(0,0,0,0.04)",
                      transition: "all 0.3s ease"
                    }}>
                      <Icon name={step.icon} style={{ width: "18px", height: "18px" }} />
                    </div>
                    <span style={{ fontSize: "12px", fontWeight: isCurrent ? "700" : "500", color: isCurrent ? "#0284c7" : (isPassed ? "#0f172a" : "#94a3b8") }}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clean Sub-info bar */}
          <div className="sub-info-bar" style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: "12px 18px", borderRadius: "10px", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ display: "flex", gap: "20px", fontSize: "12.5px", color: "#475569", flexWrap: "wrap" }}>
              <span>Driver: <strong style={{ color: "#0f172a" }}>{inTransitOrder.driverName || "Ram Singh"}</strong> ({inTransitOrder.driverPhone || "+91 98290-11234"})</span>
              <span>Vehicle: <strong style={{ color: "#0f172a" }}>{inTransitOrder.vehicleNo || "RJ-14-CC-1092"}</strong></span>
              <span>ETA: <strong style={{ color: "#0284c7" }}>{inTransitOrder.eta || "Today, 4:30 PM"}</strong></span>
            </div>
            <span className="status-badge" style={{ backgroundColor: "#d1fae5", color: "#047857", fontWeight: "700" }}>
              ❄️ Cold Chain: {inTransitOrder.temperature || "3.8 °C"} (Optimal)
            </span>
          </div>
        </div>
      )}

      {/* Statewide Warehouse Capacity Quick-Bar */}
      <div className="portal-card" style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a", margin: 0 }}>
              🏢 Statewide District Drug Warehouse (DDW) Storage Status
            </h4>
            <p style={{ fontSize: "12px", color: "#64748b", margin: 0, marginTop: "2px" }}>
              Real-time cold-chain & pallet storage utilization across key regional hubs
            </p>
          </div>
          <button className="btn-secondary" style={{ width: "auto", fontSize: "12px", padding: "6px 14px" }} onClick={() => setActiveView && setActiveView("warehouses")}>
            Inspect All Warehouses ➔
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
          {[
            { name: "Jaipur Central DDW", code: "WH-JPR-01", util: 92, status: "High Stock", color: "#ef4444" },
            { name: "Jodhpur Regional Hub", code: "WH-JDH-02", util: 78, status: "Optimal", color: "#10b981" },
            { name: "Udaipur Medical Depot", code: "WH-UDP-03", util: 85, status: "Optimal", color: "#10b981" },
            { name: "Kota Distribution Hub", code: "WH-KTA-04", util: 64, status: "Buffer Available", color: "#0284c7" }
          ].map((wh) => (
            <div key={wh.code} className="stat-mini-card" style={{ padding: "14px", borderRadius: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12.5px" }}>
                <strong style={{ color: "#0f172a" }}>{wh.name}</strong>
                <span style={{ fontSize: "11px", fontWeight: "700", color: wh.color }}>{wh.status}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11.5px", color: "#64748b", marginTop: "6px" }}>
                <span>Storage Utilized</span>
                <strong style={{ color: "#0f172a" }}>{wh.util}%</strong>
              </div>
              <div style={{ width: "100%", height: "6px", backgroundColor: "#e2e8f0", borderRadius: "3px", marginTop: "6px", overflow: "hidden" }}>
                <div style={{ width: `${wh.util}%`, height: "100%", backgroundColor: wh.color, borderRadius: "3px" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2-Column Overview Grid */}
      <div className="overview-grid">
        
        {/* Left Side: Safety Stock Alerts & AI Forecast Banner */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          
          {/* AI Demand Prediction Alert Card */}
          <div className="portal-card" style={{ padding: "20px", background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)", borderLeft: "5px solid #10b981" }}>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ backgroundColor: "#10b981", color: "#ffffff", width: "40px", height: "40px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name="cpu" />
              </div>
              <div style={{ flexGrow: 1 }}>
                <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#065f46", margin: 0 }}>AI Outbreak Forecast: Monsoon Dengue Surge</h4>
                <p style={{ fontSize: "12.5px", color: "#047857", marginTop: "2px", margin: 0 }}>
                  Predictive ML model projects +35% surge in ORS & Paracetamol demand across Jaipur Rural PHCs in next 14 days.
                </p>
              </div>
              <button className="btn-secondary" style={{ width: "auto", fontSize: "12px", margin: 0 }} onClick={() => setActiveView && setActiveView("analytics-reports")}>
                View AI Forecast <Icon name="arrow-right" />
              </button>
            </div>
          </div>

          {/* Low Stock Alerts Table */}
          <div className="portal-card" style={{ padding: "24px" }}>
            <div className="overview-card-header" style={{ marginBottom: "16px" }}>
              <div>
                <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>Critical Safety Stock Alerts</h4>
                <p style={{ fontSize: "12.5px", color: "#64748b" }}>Medicines below 20% minimum buffer inventory requirement</p>
              </div>
              <button className="btn-secondary" style={{ width: "auto", fontSize: "12px" }} onClick={() => setActiveView && setActiveView("inventory")}>
                View All Stock
              </button>
            </div>

            <div className="table-responsive">
              <table className="indent-table">
                <thead>
                  <tr>
                    <th>Medicine Name</th>
                    <th>Current Stock</th>
                    <th>Buffer Min</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "M03", name: "Azithromycin 500mg", stock: 25, min: 100, status: "Critical Shortage" },
                    { id: "M01", name: "Paracetamol 500mg", stock: 120, min: 200, status: "Low Stock" },
                    { id: "M07", name: "ORS Sachet 21.8g", stock: 340, min: 500, status: "Low Stock" }
                  ].map((item, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: "600" }}>{item.name}</td>
                      <td style={{ color: "#ef4444", fontWeight: "700" }}>{item.stock} Units</td>
                      <td>{item.min} Units</td>
                      <td>
                        <span className={`status-badge ${item.status.includes("Critical") ? "danger" : "warning"}`}>
                          {item.status}
                        </span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <button className="btn-primary" style={{ fontSize: "11.5px", padding: "5px 12px", width: "auto" }} onClick={() => setCreateModalOpen && setCreateModalOpen(true)}>
                          Raise Indent
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Side: Recent Indents Audit Table */}
        <div className="portal-card" style={{ padding: "24px" }}>
          <div className="overview-card-header" style={{ marginBottom: "16px" }}>
            <div>
              <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a" }}>Recent Requisition Indents</h4>
              <p style={{ fontSize: "12.5px", color: "#64748b" }}>Latest indent activity across facilities</p>
            </div>
            <button className="btn-secondary" style={{ width: "auto", fontSize: "12px" }} onClick={() => setActiveView && setActiveView("indents")}>
              View All Indents
            </button>
          </div>

          <div className="table-responsive">
            <table className="indent-table">
              <thead>
                <tr>
                  <th>Indent ID</th>
                  <th>Facility</th>
                  <th>Status</th>
                  <th style={{ textAlign: "right" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {indents.slice(0, 5).map((row) => (
                  <tr key={row.id}>
                    <td className="td-id">{row.id}</td>
                    <td style={{ fontSize: "13px", fontWeight: "500" }}>{row.facility}</td>
                    <td>
                      <span className={`status-badge ${row.status.toLowerCase()}`}>{row.status}</span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn-action-view" onClick={() => { if (setActiveDetailId && setDetailModalOpen) { setActiveDetailId(row.id); setDetailModalOpen(true); } }}>
                        <Icon name="eye" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
