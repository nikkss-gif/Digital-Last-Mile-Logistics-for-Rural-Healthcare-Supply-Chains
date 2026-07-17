import React from 'react';
import Icon from './Icon.jsx';

export default function DashboardOverview({
  setActiveView,
  setCurrentTab,
  counters,
  expiries,
  medicines,
  receivedSupplies,
  triggerCreateWithMed,
  setVerifyReceiptItem
}) {
  const lowStockMeds = medicines.filter(m => m.stock <= m.minLevel);
  const pendingShipments = receivedSupplies.filter(s => s.status === "Shipped");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Counters Grid */}
      <div className="summary-cards">
        <div className="summary-card interactive" onClick={() => { setActiveView("indents"); setCurrentTab("all"); }}>
          <div className="card-icon total"><Icon name="folder-open" /></div>
          <div className="card-info">
            <span className="card-label">Total Indents</span>
            <strong className="card-value">{counters.total}</strong>
            <span className="card-subtext">Lifetime requisitions</span>
          </div>
        </div>

        <div className="summary-card interactive" onClick={() => { setActiveView("indents"); setCurrentTab("pending"); }}>
          <div className="card-icon pending"><Icon name="hourglass" /></div>
          <div className="card-info">
            <span className="card-label">Awaiting Approval</span>
            <strong className="card-value">{counters.pending}</strong>
            <span className="card-subtext warning">Requires WH sign-off</span>
          </div>
        </div>

        <div className="summary-card interactive" onClick={() => { setActiveView("received"); }}>
          <div className="card-icon fulfilled"><Icon name="truck" /></div>
          <div className="card-info">
            <span className="card-label">Received Supplies</span>
            <strong className="card-value">{counters.received}</strong>
            <span className="card-subtext primary">Inventory verified</span>
          </div>
        </div>

        <div className="summary-card interactive" onClick={() => { setActiveView("expiry"); }}>
          <div className="card-icon rejected"><Icon name="alert-triangle" /></div>
          <div className="card-info">
            <span className="card-label">Expiring Batches</span>
            <strong className="card-value">{expiries.length}</strong>
            <span className="card-subtext danger">Near safety limits</span>
          </div>
        </div>
      </div>

      <div className="overview-grid">
        {/* Left Side: Chart & Alerts */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          
          {/* Double Bar Requisition Chart */}
          <div className="portal-card" style={{ padding: "24px" }}>
            <div className="overview-card-header">
              <h4>Monthly Requisition Analysis</h4>
              <div style={{ display: "flex", gap: "12px", fontSize: "11px", fontWeight: 600 }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "8px", height: "8px", backgroundColor: "var(--primary)", borderRadius: "2px" }}></span>
                  Requested Qty
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "8px", height: "8px", backgroundColor: "var(--secondary)", borderRadius: "2px" }}></span>
                  Approved Qty
                </span>
              </div>
            </div>
            
            {/* SVG Double Bar Chart */}
            <div style={{ position: "relative", width: "100%", height: "200px", marginTop: "12px" }}>
              <svg width="100%" height="100%" viewBox="0 0 500 200" preserveAspectRatio="none">
                {/* Horizontal Gridlines */}
                <line x1="30" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="70" x2="480" y2="70" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="120" x2="480" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="170" x2="480" y2="170" stroke="#cbd5e1" strokeWidth="1.5" />

                {/* Y-Axis Label Values */}
                <text x="5" y="24" fontFamily="Inter" fontSize="9" fill="#94a3b8">1500</text>
                <text x="5" y="74" fontFamily="Inter" fontSize="9" fill="#94a3b8">1000</text>
                <text x="5" y="124" fontFamily="Inter" fontSize="9" fill="#94a3b8">500</text>
                <text x="12" y="174" fontFamily="Inter" fontSize="9" fill="#94a3b8">0</text>

                {/* Bar Groups: [Requested, Approved] heights mapped to scale 1500 units = 150px height */}
                {/* Feb: Req 1200 (120px), App 1100 (110px) */}
                <rect x="65" y="50" width="16" height="120" rx="2" fill="var(--primary)" />
                <rect x="83" y="60" width="16" height="110" rx="2" fill="var(--secondary)" />

                {/* Mar: Req 950 (95px), App 850 (85px) */}
                <rect x="150" y="75" width="16" height="95" rx="2" fill="var(--primary)" />
                <rect x="168" y="85" width="16" height="85" rx="2" fill="var(--secondary)" />

                {/* Apr: Req 1400 (140px), App 1300 (130px) */}
                <rect x="235" y="30" width="16" height="140" rx="2" fill="var(--primary)" />
                <rect x="253" y="40" width="16" height="130" rx="2" fill="var(--secondary)" />

                {/* May: Req 800 (80px), App 800 (80px) */}
                <rect x="320" y="90" width="16" height="80" rx="2" fill="var(--primary)" />
                <rect x="338" y="90" width="16" height="80" rx="2" fill="var(--secondary)" />

                {/* Jun: Req 1100 (110px), App 900 (90px) */}
                <rect x="405" y="60" width="16" height="110" rx="2" fill="var(--primary)" />
                <rect x="423" y="80" width="16" height="90" rx="2" fill="var(--secondary)" />
              </svg>
            </div>
            
            {/* X-Axis labels */}
            <div style={{ display: "flex", justifyContent: "space-between", paddingLeft: "42px", paddingRight: "42px", marginTop: "8px", fontSize: "11px", fontWeight: 600, color: "var(--text-sub)" }}>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>

          {/* Safety Threshold warning list */}
          <div className="portal-card" style={{ padding: "24px" }}>
            <div className="overview-card-header">
              <h4>Safety Threshold Stock Alerts</h4>
              <span className="badge badge-warning" style={{ fontSize: "11px", fontWeight: "bold" }}>{lowStockMeds.length} Critical Items</span>
            </div>
            
            <div className="overview-content-list">
              {lowStockMeds.length === 0 ? (
                <div style={{ textAlign: "center", padding: "16px", color: "var(--text-mute)", fontSize: "12.5px" }}>
                  <Icon name="check-circle" style={{ color: "var(--secondary)", width: "32px", height: "32px", marginBottom: "6px", display: "inline-block" }} />
                  <p>All essential stocks are within buffer limits</p>
                </div>
              ) : (
                lowStockMeds.map(med => {
                  const safetyPct = Math.round((med.stock / med.maxLevel) * 100);
                  return (
                    <div className="alert-row-item" key={med.id}>
                      <div className="alert-row-left">
                        <div className="alert-row-icon danger"><Icon name="alert-circle" /></div>
                        <div className="alert-row-info">
                          <h5>{med.name}</h5>
                          <p>Current: <strong>{med.stock} {med.unit}</strong> • Buffer Limit: {med.minLevel} {med.unit}</p>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <span style={{ fontSize: "12.5px", fontWeight: "bold", color: "var(--color-rejected)" }}>{safetyPct}% Stocked</span>
                        <button className="btn-action-view" onClick={() => triggerCreateWithMed(med.id)}>
                          <Icon name="plus" style={{ width: "12px", height: "12px" }} />
                          Indent
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Expiry watch list & Shipments */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          
          {/* Expiry Watchlist widget */}
          <div className="portal-card" style={{ padding: "24px" }}>
            <div className="overview-card-header">
              <h4>Expiry Watchlist</h4>
            </div>
            
            <div className="overview-content-list">
              {expiries.slice(0, 3).map(exp => (
                <div className="alert-row-item" key={exp.id} style={{ padding: "12px" }}>
                  <div className="alert-row-left">
                    <div className="alert-row-icon warning"><Icon name="clock" /></div>
                    <div className="alert-row-info">
                      <h5 style={{ fontSize: "12.5px" }}>{exp.name}</h5>
                      <p style={{ fontSize: "11px" }}>Batch: {exp.batch} • {exp.daysLeft} days remaining</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Last-mile Shipment cold chain widgets */}
          <div className="portal-card" style={{ padding: "24px" }}>
            <div className="overview-card-header">
              <h4>Last-Mile Transit Tracker</h4>
            </div>
            
            <div className="overview-content-list">
              {pendingShipments.length === 0 ? (
                <div style={{ textAlign: "center", padding: "20px", color: "var(--text-mute)", fontSize: "12px" }}>
                  <Icon name="inbox" style={{ width: "32px", height: "32px", marginBottom: "6px", display: "inline-block" }} />
                  <p>No active shipments in transit</p>
                </div>
              ) : (
                pendingShipments.map(ship => (
                  <div className="transit-card" key={ship.id}>
                    <div className="transit-header">
                      <div>
                        <span className="transit-title">{ship.id}</span>
                        <span className="transit-meta" style={{ display: "block" }}>Source: {ship.source}</span>
                      </div>
                      <div className="cold-chain-indicator">
                        <Icon name="thermometer-snowflake" />
                        <span>{ship.temperature}</span>
                      </div>
                    </div>
                    <div className="transit-track-bar">
                      <div className="transit-track-fill" style={{ width: `${ship.progress}%` }}></div>
                    </div>
                    <div className="transit-details-row">
                      <span>Est: {ship.eta}</span>
                      <button className="btn-text" style={{ fontSize: "11px", fontWeight: "bold" }} onClick={() => setVerifyReceiptItem(ship)}>
                        Verify Arrival
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
