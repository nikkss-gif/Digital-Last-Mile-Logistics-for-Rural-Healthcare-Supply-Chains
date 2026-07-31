import React, { useState, useMemo, useCallback } from 'react';
import Icon from './Icon.jsx';
import { AI_ROUTE_MONITORING_DATA } from '../data/mockData.js';

export default function AIRouteMonitoring({ triggerToast }) {
  const [routes, setRoutes] = useState([
    ...AI_ROUTE_MONITORING_DATA,
    {
      id: "RTE-103",
      shipmentNo: "ORD-2026-07-9915",
      vehicleNo: "RJ-14-CC-3341",
      driverName: "Vikram Rathore",
      driverPhone: "+91 98290-77881",
      suggestedRoute: "Jaipur DDW ➔ Ajmer Expressway ➔ Dudu CHC (58 km, 65 mins)",
      driverRoute: "Jaipur DDW ➔ Ajmer Expressway ➔ Dudu CHC (58 km, 65 mins)",
      eta: "06:10 PM (On Schedule)",
      distanceCovered: "42 km / 58 km",
      deviationDetected: false,
      deviationReason: "None - Strict compliance with AI Suggested Optimal Route.",
      speedAvg: "52 km/h",
      coldChainStatus: "Optimal (3.5°C)",
      status: "On Optimal Route"
    },
    {
      id: "RTE-104",
      shipmentNo: "ORD-2026-07-9912",
      vehicleNo: "RJ-14-EV-9012",
      driverName: "Mahesh Sharma",
      driverPhone: "+91 97850-22119",
      suggestedRoute: "Jaipur DDW ➔ Amber Bypass ➔ Shahpura PHC (64 km, 70 mins)",
      driverRoute: "Jaipur DDW ➔ Amber Bypass ➔ Shahpura PHC (64 km, 70 mins)",
      eta: "06:45 PM (On Schedule)",
      distanceCovered: "28 km / 64 km",
      deviationDetected: false,
      deviationReason: "None - Live GPS telemetry optimal.",
      speedAvg: "48 km/h",
      coldChainStatus: "Optimal (4.0°C)",
      status: "On Optimal Route"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Selected route for Live GPS Telematics Modal
  const [selectedRouteForGps, setSelectedRouteForGps] = useState(null);

  // Modal for Dispatching New Carrier Van
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState(false);
  const [newDispatchData, setNewDispatchData] = useState({
    vehicleNo: "RJ-14-CC-5521",
    driverName: "Ramesh Chand",
    driverPhone: "+91 98290-99001",
    destination: "PHC Bassi",
    payloadType: "Cold Chain Biologics (2°C–8°C)",
    aiRoutePref: "Fastest Express Highway"
  });

  // Action: Run AI Route Optimization Audit
  const handleRunAiAudit = useCallback(() => {
    triggerToast("AI Telematics Audit Complete", "Scanned 14 active fleet vehicles. 1 route deviation detected & auto-rerouted.", "success");
  }, [triggerToast]);

  // Action: Resolve Deviation Alert & Override Route
  const handleResolveDeviation = useCallback((routeId) => {
    setRoutes(prev => prev.map(r => {
      if (r.id === routeId) {
        return {
          ...r,
          deviationDetected: false,
          status: "On Optimal Route (AI Rerouted)",
          driverRoute: r.suggestedRoute,
          eta: "4:45 PM (Reroute Applied)",
          deviationReason: "Resolved: Driver guided back to optimal route via AI SMS instructions."
        };
      }
      return r;
    }));
    triggerToast("AI Reroute Approved", "Driver notified via SMS with optimal GPS path.", "success");
    setSelectedRouteForGps(prev => (prev && prev.id === routeId) ? {
      ...prev,
      deviationDetected: false,
      status: "On Optimal Route (AI Rerouted)",
      driverRoute: prev.suggestedRoute,
      eta: "4:45 PM (Reroute Applied)"
    } : prev);
  }, [triggerToast]);

  // Action: Dispatch New Carrier Form Submit
  const handleCreateDispatch = useCallback((e) => {
    e.preventDefault();
    const newRoute = {
      id: `RTE-10${routes.length + 1}`,
      shipmentNo: `ORD-2026-07-${9922 + routes.length}`,
      vehicleNo: newDispatchData.vehicleNo,
      driverName: newDispatchData.driverName,
      driverPhone: newDispatchData.driverPhone,
      suggestedRoute: `Jaipur Central DDW ➔ Express Hwy ➔ ${newDispatchData.destination} (36 km, 45 mins)`,
      driverRoute: `Jaipur Central DDW ➔ Express Hwy ➔ ${newDispatchData.destination} (36 km, 45 mins)`,
      eta: "Today 05:30 PM (Dispatched)",
      distanceCovered: "0 km / 36 km",
      deviationDetected: false,
      deviationReason: "Newly dispatched carrier vehicle.",
      speedAvg: "0 km/h (Loading Complete)",
      coldChainStatus: "Optimal (3.6°C)",
      status: "On Optimal Route"
    };
    setRoutes(prev => [newRoute, ...prev]);
    setIsDispatchModalOpen(false);
    triggerToast("Carrier Dispatched", `Vehicle ${newDispatchData.vehicleNo} loaded and assigned to ${newDispatchData.destination}`, "success");
  }, [routes.length, newDispatchData, triggerToast]);

  const filteredRoutes = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return routes.filter(r => {
      const matchesSearch = r.vehicleNo.toLowerCase().includes(term) ||
                            r.driverName.toLowerCase().includes(term) ||
                            r.shipmentNo.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "All" ||
                            (statusFilter === "Deviation" && r.deviationDetected) ||
                            (statusFilter === "Optimal" && !r.deviationDetected);
      return matchesSearch && matchesStatus;
    });
  }, [routes, searchTerm, statusFilter]);

  const activeAlertCount = useMemo(() => {
    return routes.filter(r => r.deviationDetected).length;
  }, [routes]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🤖</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>AI Route & Fleet GPS Monitoring</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Real-Time Fleet GPS Telematics, AI Route Optimization, Driver Communication & Cold-Chain Telemetry
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button className="btn-secondary" onClick={handleRunAiAudit} style={{ padding: "10px 16px", fontSize: "13px" }}>
              <Icon name="cpu" /> Run AI Route Audit
            </button>
            <button className="btn-primary" onClick={() => setIsDispatchModalOpen(true)} style={{ padding: "10px 20px", fontSize: "13px" }}>
              <Icon name="plus-circle" /> Dispatch New Carrier Van
            </button>
          </div>
        </div>
      </div>

      {/* Operational KPI Summary Strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        <div className="portal-card" style={{ padding: "18px 20px", borderLeft: "4px solid #0284c7" }}>
          <div style={{ fontSize: "12px", color: "#0369a1", fontWeight: "700" }}>Active Fleet Vehicles</div>
          <div style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>{routes.length} Vans</div>
          <div style={{ fontSize: "11px", color: "#10b981", fontWeight: "700", marginTop: "2px" }}>100% GPS Telematic Tracked</div>
        </div>

        <div className="portal-card" style={{ padding: "18px 20px", borderLeft: "4px solid #10b981" }}>
          <div style={{ fontSize: "12px", color: "#166534", fontWeight: "700" }}>AI Route Compliance</div>
          <div style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
            {Math.round(((routes.length - activeAlertCount) / routes.length) * 100)}%
          </div>
          <div style={{ fontSize: "11px", color: "#059669", fontWeight: "700", marginTop: "2px" }}>Optimal Route Adherence</div>
        </div>

        <div className="portal-card" style={{ padding: "18px 20px", borderLeft: "4px solid #ef4444" }}>
          <div style={{ fontSize: "12px", color: "#b91c1c", fontWeight: "700" }}>Route Deviation Alerts</div>
          <div style={{ fontSize: "24px", fontWeight: "800", color: "#ef4444", marginTop: "4px" }}>
            {activeAlertCount} Alert{activeAlertCount !== 1 ? 's' : ''}
          </div>
          <div style={{ fontSize: "11px", color: activeAlertCount > 0 ? "#ef4444" : "#10b981", fontWeight: "700", marginTop: "2px" }}>
            {activeAlertCount > 0 ? "Action Required" : "All Drivers Compliant"}
          </div>
        </div>

        <div className="portal-card" style={{ padding: "18px 20px", borderLeft: "4px solid #7c3aed" }}>
          <div style={{ fontSize: "12px", color: "#6d28d9", fontWeight: "700" }}>Cold Chain Compliance</div>
          <div style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>3.8°C Avg</div>
          <div style={{ fontSize: "11px", color: "#7c3aed", fontWeight: "700", marginTop: "2px" }}>2°C–8°C Biologics Safe</div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="portal-card" style={{ padding: "16px 24px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <div className="search-box" style={{ maxWidth: "380px", margin: 0 }}>
          <Icon name="search" />
          <input
            type="text"
            placeholder="Search vehicle, driver name, or order #..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>Route Status:</span>
          <div className="select-wrapper">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Active Routes ({routes.length})</option>
              <option value="Deviation">Route Deviations ({activeAlertCount})</option>
              <option value="Optimal">On Optimal Route ({routes.length - activeAlertCount})</option>
            </select>
          </div>
        </div>
      </div>

      {/* Route Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {filteredRoutes.map(route => (
          <div
            key={route.id}
            className="portal-card"
            style={{
              padding: "24px",
              border: route.deviationDetected ? "2px solid #f87171" : "1px solid var(--border)",
              boxShadow: route.deviationDetected ? "0 4px 20px rgba(239, 68, 68, 0.1)" : "none"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0284c7", fontWeight: "700" }}>{route.shipmentNo}</span>
                  <span style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>ID: {route.id}</span>
                </div>
                <h3 style={{ fontSize: "17.5px", fontWeight: "700", color: "#0f172a", marginTop: "6px" }}>
                  Vehicle {route.vehicleNo} — Driver: {route.driverName} ({route.driverPhone})
                </h3>
              </div>
              
              <span className="status-badge" style={{ backgroundColor: route.deviationDetected ? "#fee2e2" : "#d1fae5", color: route.deviationDetected ? "#ef4444" : "#047857", fontSize: "12px", fontWeight: "700" }}>
                {route.status}
              </span>
            </div>

            {/* Route Comparison Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div style={{ backgroundColor: "#f0fdf4", padding: "16px", borderRadius: "12px", border: "1px solid #86efac" }}>
                <div style={{ fontSize: "11.5px", fontWeight: "700", color: "#166534", textTransform: "uppercase", marginBottom: "4px", letterSpacing: "0.5px" }}>
                  🧠 AI Suggested Optimal Route
                </div>
                <div style={{ fontSize: "13.5px", fontWeight: "600", color: "#0f172a" }}>
                  {route.suggestedRoute}
                </div>
              </div>

              <div style={{ backgroundColor: route.deviationDetected ? "#fff1f2" : "#f0f9ff", padding: "16px", borderRadius: "12px", border: route.deviationDetected ? "1px solid #fca5a5" : "1px solid #93c5fd" }}>
                <div style={{ fontSize: "11.5px", fontWeight: "700", color: route.deviationDetected ? "#9f1239" : "#1e40af", textTransform: "uppercase", marginBottom: "4px", letterSpacing: "0.5px" }}>
                  🚛 Active Driver Route
                </div>
                <div style={{ fontSize: "13.5px", fontWeight: "600", color: "#0f172a" }}>
                  {route.driverRoute}
                </div>
              </div>
            </div>

            {/* Metrics & Action Buttons Bar */}
            <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#f8fafc", padding: "14px 20px", borderRadius: "10px", border: "1px solid #e2e8f0", flexWrap: "wrap", gap: "12px" }}>
              <div style={{ display: "flex", gap: "20px", fontSize: "13px", flexWrap: "wrap" }}>
                <span>⏱️ <strong>ETA:</strong> {route.eta}</span>
                <span>📏 <strong>Distance:</strong> {route.distanceCovered}</span>
                <span>⚡ <strong>Avg Speed:</strong> {route.speedAvg}</span>
                <span>❄️ <strong>Cold Chain:</strong> {route.coldChainStatus}</span>
              </div>

              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <button
                  className="btn-secondary"
                  style={{ padding: "8px 14px", fontSize: "12.5px" }}
                  onClick={() => setSelectedRouteForGps(route)}
                >
                  <Icon name="navigation" /> View Live GPS Telematics
                </button>

                {route.deviationDetected ? (
                  <button
                    className="btn-primary"
                    style={{ padding: "8px 16px", fontSize: "12.5px", backgroundColor: "#10b981" }}
                    onClick={() => handleResolveDeviation(route.id)}
                  >
                    <Icon name="check-circle" /> Resolve Alert & Reroute SMS
                  </button>
                ) : (
                  <button
                    className="btn-primary"
                    style={{ padding: "8px 16px", fontSize: "12.5px", backgroundColor: "#0284c7" }}
                    onClick={() => triggerToast("Driver Contacted", `Call initiated to driver ${route.driverName} (${route.driverPhone})`, "info")}
                  >
                    <Icon name="phone" /> Contact Driver
                  </button>
                )}
              </div>
            </div>

            {/* Deviation Alert Detail Banner */}
            {route.deviationDetected && (
              <div style={{ marginTop: "14px", backgroundColor: "#fef2f2", padding: "14px 18px", borderRadius: "10px", borderLeft: "4px solid #ef4444", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <div style={{ fontSize: "12.5px", color: "#991b1b" }}>
                  <strong>⚠️ Route Deviation Detected by AI:</strong> {route.deviationReason}
                </div>
                <button
                  style={{ border: "none", backgroundColor: "#ef4444", color: "#ffffff", padding: "6px 14px", borderRadius: "20px", fontSize: "11.5px", fontWeight: "700", cursor: "pointer" }}
                  onClick={() => handleResolveDeviation(route.id)}
                >
                  Approve AI Reroute ➔
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* LIVE GPS TELEMATICS & SENSOR MONITORING MODAL */}
      {selectedRouteForGps && (
        <div className="modal-overlay active" onClick={() => setSelectedRouteForGps(null)}>
          <div className="modal-card" style={{ maxWidth: "860px", width: "95%" }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header" style={{ background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)" }}>
              <div className="title-section" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "12px", backgroundColor: "#10b981", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name="navigation" style={{ width: "24px", height: "24px" }} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <h3>Live GPS Telematics: {selectedRouteForGps.vehicleNo}</h3>
                    <span className="status-badge" style={{ backgroundColor: selectedRouteForGps.deviationDetected ? "#fee2e2" : "#d1fae5", color: selectedRouteForGps.deviationDetected ? "#ef4444" : "#047857" }}>
                      ● {selectedRouteForGps.status}
                    </span>
                  </div>
                  <p style={{ fontSize: "12.5px", color: "#475569", marginTop: "2px" }}>
                    Driver: <strong>{selectedRouteForGps.driverName}</strong> ({selectedRouteForGps.driverPhone}) • Order: <strong>{selectedRouteForGps.shipmentNo}</strong>
                  </p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setSelectedRouteForGps(null)}>
                <Icon name="x" />
              </button>
            </div>

            <div className="modal-body" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              
              {/* Telematics Sensor Readouts Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                <div style={{ backgroundColor: "#f0f9ff", padding: "14px", borderRadius: "12px", border: "1px solid #bae6fd", textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#0369a1", fontWeight: "700", textTransform: "uppercase" }}>❄️ Cold Chain Temp</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>3.8°C</div>
                  <div style={{ fontSize: "10.5px", color: "#10b981", fontWeight: "700", marginTop: "2px" }}>Safe (2°C–8°C Range)</div>
                </div>

                <div style={{ backgroundColor: "#f0fdf4", padding: "14px", borderRadius: "12px", border: "1px solid #a7f3d0", textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#166534", fontWeight: "700", textTransform: "uppercase" }}>💧 Storage Humidity</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>54% RH</div>
                  <div style={{ fontSize: "10.5px", color: "#059669", fontWeight: "700", marginTop: "2px" }}>Optimal Moisture</div>
                </div>

                <div style={{ backgroundColor: "#fffbeb", padding: "14px", borderRadius: "12px", border: "1px solid #fde68a", textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#b45309", fontWeight: "700", textTransform: "uppercase" }}>🔋 Carrier Fuel / Battery</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>82%</div>
                  <div style={{ fontSize: "10.5px", color: "#b45309", fontWeight: "700", marginTop: "2px" }}>Range: 240 km</div>
                </div>

                <div style={{ backgroundColor: "#f5f3ff", padding: "14px", borderRadius: "12px", border: "1px solid #ddd6fe", textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6d28d9", fontWeight: "700", textTransform: "uppercase" }}>📳 Shock / Vibration</div>
                  <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>0.02g</div>
                  <div style={{ fontSize: "10.5px", color: "#7c3aed", fontWeight: "700", marginTop: "2px" }}>Smooth Road Transit</div>
                </div>
              </div>

              {/* Vector Map Simulation Visual */}
              <div style={{ backgroundColor: "#0f172a", borderRadius: "16px", padding: "20px", color: "#ffffff", position: "relative", overflow: "hidden" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", borderBottom: "1px solid #334155", paddingBottom: "10px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#38bdf8" }}>
                    📍 Live GPS Map Tracker — Jaipur DDW ➔ Destination Node
                  </span>
                  <span style={{ fontSize: "11px", color: "#4ade80", fontWeight: "700" }}>
                    ● 1-Sec Telemetry Pulse Active
                  </span>
                </div>

                <svg viewBox="0 0 700 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto" }}>
                  {/* Grid Lines */}
                  <path d="M 0 50 H 700 M 0 100 H 700 M 0 150 H 700" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
                  
                  {/* Route Paths */}
                  <path d="M 60 100 C 200 40, 400 160, 640 100" stroke="#38bdf8" strokeWidth="4" fill="none" strokeDasharray="8 6" />
                  
                  {/* Vehicle Current Location Marker */}
                  <circle cx="380" cy="115" r="16" fill="#10b981" opacity="0.3" />
                  <circle cx="380" cy="115" r="8" fill="#10b981" />
                  <text x="380" y="145" fontFamily="Inter" fontSize="10" fontWeight="bold" fill="#38bdf8" textAnchor="middle">{selectedRouteForGps.vehicleNo}</text>

                  {/* Origin & Destination Nodes */}
                  <g transform="translate(40, 80)">
                    <rect x="0" y="0" width="100" height="40" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="50" y="24" fontFamily="Inter" fontSize="10" fontWeight="bold" fill="#ffffff" textAnchor="middle">Jaipur Central DDW</text>
                  </g>

                  <g transform="translate(560, 80)">
                    <rect x="0" y="0" width="100" height="40" rx="8" fill="#1e293b" stroke="#4ade80" strokeWidth="1.5" />
                    <text x="50" y="24" fontFamily="Inter" fontSize="10" fontWeight="bold" fill="#ffffff" textAnchor="middle">Facility Depot</text>
                  </g>
                </svg>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px", fontSize: "12px", color: "#94a3b8" }}>
                  <span>Distance Covered: <strong>{selectedRouteForGps.distanceCovered}</strong></span>
                  <span>Avg Speed: <strong>{selectedRouteForGps.speedAvg}</strong></span>
                  <span>ETA: <strong style={{ color: "#38bdf8" }}>{selectedRouteForGps.eta}</strong></span>
                </div>
              </div>

              {/* Driver Communication Panel */}
              <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", marginBottom: "10px" }}>
                  📱 Direct Driver & Logistics Action Protocol
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    className="btn-primary"
                    style={{ fontSize: "12.5px", padding: "8px 16px" }}
                    onClick={() => triggerToast("Driver Call", `Connecting to ${selectedRouteForGps.driverName} (${selectedRouteForGps.driverPhone})...`, "info")}
                  >
                    <Icon name="phone" /> Call Driver Now
                  </button>

                  <button
                    className="btn-secondary"
                    style={{ fontSize: "12.5px", padding: "8px 16px" }}
                    onClick={() => triggerToast("Reroute SMS Sent", `GPS navigation update sent to driver ${selectedRouteForGps.driverName}`, "success")}
                  >
                    <Icon name="send" /> Dispatch AI Reroute SMS
                  </button>

                  {selectedRouteForGps.deviationDetected && (
                    <button
                      className="btn-primary"
                      style={{ fontSize: "12.5px", padding: "8px 16px", backgroundColor: "#10b981" }}
                      onClick={() => handleResolveDeviation(selectedRouteForGps.id)}
                    >
                      <Icon name="check-circle" /> Resolve Route Alert
                    </button>
                  )}
                </div>
              </div>

            </div>

            <div className="modal-footer" style={{ padding: "16px 24px", backgroundColor: "#f8fafc", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end" }}>
              <button className="btn-secondary" onClick={() => setSelectedRouteForGps(null)}>
                Close Telematics Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DISPATCH NEW CARRIER VAN MODAL */}
      {isDispatchModalOpen && (
        <div className="modal-overlay active">
          <div className="modal-card" style={{ maxWidth: "560px" }}>
            <div className="modal-header">
              <div className="title-section">
                <Icon name="truck" className="header-icon" />
                <div>
                  <h3>Dispatch New Fleet Carrier</h3>
                  <p>Assign driver, cold chain vehicle, and destination facility</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setIsDispatchModalOpen(false)}>
                <Icon name="x" />
              </button>
            </div>

            <form onSubmit={handleCreateDispatch}>
              <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Vehicle Reg Number</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={newDispatchData.vehicleNo}
                      onChange={(e) => setNewDispatchData({ ...newDispatchData, vehicleNo: e.target.value })}
                      placeholder="e.g. RJ-14-CC-5521"
                    />
                  </div>
                  <div className="form-group">
                    <label>Destination Facility</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={newDispatchData.destination}
                      onChange={(e) => setNewDispatchData({ ...newDispatchData, destination: e.target.value })}
                      placeholder="e.g. PHC Bassi"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div className="form-group">
                    <label>Driver Name</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={newDispatchData.driverName}
                      onChange={(e) => setNewDispatchData({ ...newDispatchData, driverName: e.target.value })}
                      placeholder="e.g. Ramesh Chand"
                    />
                  </div>
                  <div className="form-group">
                    <label>Driver Phone Number</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={newDispatchData.driverPhone}
                      onChange={(e) => setNewDispatchData({ ...newDispatchData, driverPhone: e.target.value })}
                      placeholder="+91 98290-00000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Payload Cargo Classification</label>
                  <div className="select-wrapper">
                    <select
                      value={newDispatchData.payloadType}
                      onChange={(e) => setNewDispatchData({ ...newDispatchData, payloadType: e.target.value })}
                      style={{ width: "100%" }}
                    >
                      <option value="Cold Chain Biologics (2°C–8°C)">Cold Chain Biologics (2°C–8°C Vaccines & Insulin)</option>
                      <option value="Standard Essential Medicines">Standard Essential Medicines (Analgesics & Antibiotics)</option>
                      <option value="Emergency Outbreak Medical Supplies">Emergency Outbreak Medical Supplies</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>AI Route Optimization Preference</label>
                  <div className="select-wrapper">
                    <select
                      value={newDispatchData.aiRoutePref}
                      onChange={(e) => setNewDispatchData({ ...newDispatchData, aiRoutePref: e.target.value })}
                      style={{ width: "100%" }}
                    >
                      <option value="Fastest Express Highway">Fastest Express Highway (Avoid Traffic Traffic)</option>
                      <option value="Shortest Distance Path">Shortest Distance Path</option>
                      <option value="All-Weather Paved Route">All-Weather Paved Route (Monsoon Safe)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsDispatchModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Icon name="check-circle" /> Confirm Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
