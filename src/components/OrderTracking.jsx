import React from 'react';
import Icon from './Icon.jsx';

export default function OrderTracking({ indents, selectedIndent, setSelectedIndent, triggerToast }) {
  const currentOrder = selectedIndent || indents.find(i => i.status === "In Transit") || indents[0];

  const handleSimulateStepUpdate = (newStep, stepName) => {
    currentOrder.trackingStep = newStep;
    if (newStep === 6) currentOrder.status = "Delivered";
    else if (newStep === 4 || newStep === 5) currentOrder.status = "Dispatched";
    else if (newStep === 2 || newStep === 3) currentOrder.status = "Approved";

    triggerToast("Order Status Updated", `Order #${currentOrder.orderNo} updated to: ${stepName}`, "success");
  };

  const steps = [
    { stage: 1, label: "Order Created", desc: "Indent requisition submitted by Pharmacist", icon: "clipboard-list" },
    { stage: 2, label: "Approved", desc: "Signed off by District Warehouse DDW Manager", icon: "check-circle-2" },
    { stage: 3, label: "Packed", desc: "Packed in Barcode thermal crate with gel packs", icon: "box" },
    { stage: 4, label: "Dispatched", desc: "Loaded onto carrier vehicle at DDW Bay 2", icon: "send" },
    { stage: 5, label: "In Transit", desc: "GPS active en route to destination facility", icon: "truck" },
    { stage: 6, label: "Delivered", desc: "Received, scanned & POD verified at clinic", icon: "shield-check" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", width: "100%" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🚚</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Amazon-Style Live Order Tracker</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Live 6-Step Visual Tracking from Order Requisition to Last-Mile Delivery POD
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#475569" }}>Select Active Shipment:</label>
            <div className="select-wrapper">
              <select
                value={currentOrder?.id}
                onChange={(e) => {
                  const selected = indents.find(i => i.id === e.target.value);
                  if (selected) setSelectedIndent(selected);
                }}
              >
                {indents.map(ind => (
                  <option key={ind.id} value={ind.id}>
                    #{ind.orderNo || ind.id} ({ind.facility} — {ind.status})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {currentOrder && (
        <React.Fragment>
          {/* Main Order Card */}
          <div className="portal-card" style={{ padding: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0284c7", fontSize: "12px", fontWeight: "700" }}>
                  Order Number: #{currentOrder.orderNo || currentOrder.id}
                </span>
                <h2 style={{ fontSize: "22px", fontWeight: "700", color: "#0f172a", marginTop: "8px" }}>
                  Destination: {currentOrder.facility} ({currentOrder.district})
                </h2>
                <p style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
                  Requisition Date: <strong>{currentOrder.date}</strong> • Approved By: <strong>{currentOrder.approvedBy}</strong>
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <span className={`status-badge ${currentOrder.status.toLowerCase()}`} style={{ fontSize: "14px", padding: "6px 16px" }}>
                  {currentOrder.status}
                </span>
                <span style={{ display: "block", fontSize: "12.5px", color: "#64748b", marginTop: "6px" }}>
                  ETA: <strong>{currentOrder.eta || "Standard Transit"}</strong>
                </span>
              </div>
            </div>

            {/* Amazon 6-Stage Visual Stepper */}
            <div style={{ margin: "32px 0 40px 0", position: "relative" }}>
              <div style={{ position: "absolute", top: "24px", left: "5%", right: "5%", height: "4px", backgroundColor: "#e2e8f0", zIndex: 1 }}></div>
              <div style={{
                position: "absolute",
                top: "24px",
                left: "5%",
                width: `${Math.max(0, ((currentOrder.trackingStep - 1) / 5) * 90)}%`,
                height: "4px",
                backgroundColor: "#0284c7",
                zIndex: 1,
                transition: "width 0.4s ease"
              }}></div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "12px", position: "relative", zIndex: 2 }}>
                {steps.map(st => {
                  const isDone = currentOrder.trackingStep >= st.stage;
                  const isCurrent = currentOrder.trackingStep === st.stage;
                  return (
                    <div key={st.stage} style={{ textAlign: "center" }}>
                      <div
                        onClick={() => handleSimulateStepUpdate(st.stage, st.label)}
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          backgroundColor: isDone ? "#0284c7" : "#ffffff",
                          border: isDone ? "3px solid #0284c7" : "3px solid #cbd5e1",
                          color: isDone ? "#ffffff" : "#94a3b8",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          margin: "0 auto 12px auto",
                          cursor: "pointer",
                          boxShadow: isCurrent ? "0 0 0 6px rgba(2, 132, 199, 0.2)" : "0 2px 8px rgba(0,0,0,0.05)",
                          transition: "all 0.3s ease"
                        }}
                        title={`Click to simulate status: ${st.label}`}
                      >
                        <Icon name={st.icon} style={{ width: "22px", height: "22px" }} />
                      </div>
                      <h5 style={{ fontSize: "13px", fontWeight: isCurrent ? "700" : "600", color: isCurrent ? "#0284c7" : (isDone ? "#0f172a" : "#94a3b8") }}>
                        {st.stage}. {st.label}
                      </h5>
                      <p style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{st.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Carrier & Cold Chain Info Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginTop: "24px" }}>
              <div className="stat-mini-card" style={{ padding: "16px 20px", borderRadius: "12px" }}>
                <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>Carrier Vehicle</span>
                <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a", marginTop: "4px" }}>
                  🚚 {currentOrder.vehicleNo || "RJ-14-CC-1092"}
                </h4>
                <p style={{ fontSize: "12px", color: "#475569", marginTop: "2px" }}>Refrigerated Cold Chain Van</p>
              </div>

              <div className="stat-mini-card" style={{ padding: "16px 20px", borderRadius: "12px" }}>
                <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>Driver Contact</span>
                <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#0f172a", marginTop: "4px" }}>
                  👨‍✈️ {currentOrder.driverName || "Ram Singh"}
                </h4>
                <p style={{ fontSize: "12px", color: "#0284c7", fontWeight: "600", marginTop: "2px" }}>
                  📞 {currentOrder.driverPhone || "+91 98290-11234"}
                </p>
              </div>

              <div style={{ backgroundColor: "#f0fdf4", padding: "16px 20px", borderRadius: "12px", border: "1.5px solid #6ee7b7" }}>
                <span style={{ fontSize: "11px", color: "#047857", fontWeight: "600", textTransform: "uppercase" }}>Cold-Chain Sensor</span>
                <h4 style={{ fontSize: "15px", fontWeight: "700", color: "#065f46", marginTop: "4px" }}>
                  ❄️ {currentOrder.temperature || "3.8 °C"}
                </h4>
                <p style={{ fontSize: "12px", color: "#10b981", fontWeight: "600", marginTop: "2px" }}>✓ Compliant (2°C – 8°C Safe Range)</p>
              </div>
            </div>

            {/* Medicines List in Order */}
            <div style={{ marginTop: "28px" }}>
              <h4 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "14px", color: "#0f172a" }}>Shipment Medicines Manifest</h4>
              <div className="table-responsive">
                <table className="indent-table">
                  <thead>
                    <tr>
                      <th>Medicine Description</th>
                      <th style={{ textAlign: "center" }}>Requested Qty</th>
                      <th style={{ textAlign: "center" }}>Approved Qty</th>
                      <th>Packaging Unit</th>
                      <th style={{ textAlign: "right" }}>Est. Unit Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrder.medicines.map((m, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: "600", color: "#0f172a" }}>{m.name}</td>
                        <td style={{ textAlign: "center" }}>{m.requestedQty || m.qty}</td>
                        <td style={{ textAlign: "center", fontWeight: "bold", color: "#0284c7" }}>{m.approvedQty || m.qty}</td>
                        <td>{m.unit}</td>
                        <td style={{ textAlign: "right" }}>₹{((m.unitPrice || 2.5) * (m.approvedQty || m.qty)).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </React.Fragment>
      )}

    </div>
  );
}
