import React from 'react';
import Icon from './Icon.jsx';

export default function Profile({ triggerToast }) {
  const handleSaveProfile = (e) => {
    e.preventDefault();
    triggerToast("Profile Updated", "User operational credentials updated successfully.", "success");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>👤</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>User Profile & Operational Account</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Manage Account Information, Contact Details & System Access Credentials
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "20px" }}>
        <div className="portal-card" style={{ padding: "28px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <img
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150"
            alt="Dr. Alok Mathur"
            style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", border: "3px solid #0284c7", marginBottom: "16px" }}
          />
          <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a" }}>Dr. Alok Mathur</h3>
          <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0369a1", marginTop: "6px", fontWeight: "700" }}>
            RMSCL Admin
          </span>
          <p style={{ fontSize: "12px", color: "#64748b", marginTop: "8px" }}>Scope: Rajasthan State Operational HQ</p>
          <button className="btn-secondary" style={{ marginTop: "20px", width: "100%", justifyContent: "center" }} onClick={() => triggerToast("Avatar Sync", "Image upload dialog triggered.", "info")}>
            <Icon name="upload" /> Change Avatar
          </button>
        </div>

        <div className="portal-card" style={{ padding: "28px" }}>
          <h4 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", marginBottom: "20px" }}>
            Official Credentials & Contact Info
          </h4>

          <form onSubmit={handleSaveProfile}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label>Full Employee Name</label>
                <input type="text" className="form-control" defaultValue="Dr. Alok Mathur" required />
              </div>
              <div className="form-group">
                <label>Designation Title</label>
                <input type="text" className="form-control" defaultValue="Senior Logistics Administrator" required />
              </div>
              <div className="form-group">
                <label>Staff Official ID</label>
                <input type="text" className="form-control" defaultValue="RMSCL-HQ-ADM-001" readOnly />
              </div>
              <div className="form-group">
                <label>Contact Phone</label>
                <input type="tel" className="form-control" defaultValue="+91 98290 12345" required />
              </div>
              <div className="form-group">
                <label>Official Email Address</label>
                <input type="email" className="form-control" defaultValue="alok.mathur@rmscl.gov.in" required />
              </div>
              <div className="form-group">
                <label>Assigned HQ / Facility</label>
                <input type="text" className="form-control" defaultValue="RMSCL HQ Jaipur" readOnly />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: "auto", marginTop: "24px" }}>
              <Icon name="check-circle" /> Save Profile Details
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
