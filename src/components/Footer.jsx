import React from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';

export default function Footer({
  isDarkMode = false,
  onBackToHome,
  onAboutClick,
  onActsClick,
  onContactClick,
  onUserManualClick,
  triggerToast
}) {
  return (
    <footer style={{
      backgroundColor: isDarkMode ? "#040D1A" : "#0F172A",
      color: "#FFFFFF",
      paddingTop: "40px",
      paddingBottom: "24px",
      borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #1E293B",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <div style={{ width: "100%", padding: "0 48px", boxSizing: "border-box" }}>

        {/* 1. Emergency Dispatch Hotline Capsule Banner */}
        <div style={{
          backgroundColor: "rgba(15, 23, 42, 0.75)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "20px",
          padding: "20px 36px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "40px",
          boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
          width: "100%",
          boxSizing: "border-box"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: "1 1 auto" }}>
            <div style={{
              backgroundColor: "#2563EB",
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              flexShrink: 0,
              boxShadow: "0 4px 14px rgba(37, 99, 235, 0.4)"
            }}>
              <Icon name="phone" style={{ width: "24px", height: "24px" }} />
            </div>
            <div>
              <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.8px", color: "#38BDF8", fontWeight: "800" }}>
                24/7 STATE HEALTHCARE EMERGENCY DISPATCH HOTLINE
              </div>
              <div style={{ fontSize: "20px", fontWeight: "800", color: "#FFFFFF", marginTop: "2px" }}>
                1800-SWASTH-LOGISTICS <span style={{ fontSize: "14px", color: "#94A3B8", fontWeight: "500" }}>(1800-792-784)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => triggerToast && triggerToast("Emergency Dispatch Triggered", "Priority cold-chain van dispatch code sent to nearest DDW Hub.", "warning")}
            style={{
              background: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
              color: "#FFFFFF",
              border: "none",
              padding: "12px 26px",
              borderRadius: "20px",
              fontSize: "13px",
              fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(239, 68, 68, 0.35)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "all 0.2s ease"
            }}
          >
            <Icon name="zap" style={{ width: "15px", height: "15px" }} /> Rapid Emergency Indent Dispatch
          </button>
        </div>

        {/* 2. Main 4-Column Grid (Full Width Expansion) */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2.2fr 1fr 1fr 1.4fr",
          gap: "48px",
          width: "100%",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          paddingBottom: "40px",
          marginBottom: "24px",
          boxSizing: "border-box"
        }}>

          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <BrandLogo width={42} height={42} />
              <div>
                <div style={{ fontSize: "24px", fontWeight: "800", color: "#FFFFFF", letterSpacing: "-0.5px" }}>
                  SwasthSetu
                </div>
                <div style={{ fontSize: "10.5px", color: "#38BDF8", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  GOVERNMENT OF RAJASTHAN INITIATIVE
                </div>
              </div>
            </div>

            <p style={{ fontSize: "13.5px", color: "#94A3B8", lineHeight: "1.65", maxWidth: "460px", margin: 0 }}>
              State-wide AI-powered last-mile healthcare logistics & cold-chain telematics network connecting Rajasthan's 33 District Drug Warehouses with 2,450+ frontline PHCs.
            </p>
          </div>

          {/* Col 2: Platform Capabilities */}
          <div>
            <h5 style={{ fontSize: "15px", fontWeight: "800", color: "#FFFFFF", marginBottom: "20px", letterSpacing: "0.5px" }}>
              Platform Capabilities
            </h5>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13.5px", color: "#94A3B8" }}>
              <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={onBackToHome} onMouseEnter={(e) => e.currentTarget.style.color = "#FFFFFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>AI Demand Forecasting</span>
              <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={onBackToHome} onMouseEnter={(e) => e.currentTarget.style.color = "#FFFFFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>Smart Route Telematics</span>
              <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={onBackToHome} onMouseEnter={(e) => e.currentTarget.style.color = "#FFFFFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>7-Stage Order Workflow</span>
              <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={onBackToHome} onMouseEnter={(e) => e.currentTarget.style.color = "#FFFFFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>FEFO Expiry Redistribution</span>
              <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={onBackToHome} onMouseEnter={(e) => e.currentTarget.style.color = "#FFFFFF"} onMouseLeave={(e) => e.currentTarget.style.color = "#94A3B8"}>Offline Sync Engine</span>
            </div>
          </div>

          {/* Col 3: State Infrastructure */}
          <div>
            <h5 style={{ fontSize: "15px", fontWeight: "800", color: "#FFFFFF", marginBottom: "20px", letterSpacing: "0.5px" }}>
              State Infrastructure
            </h5>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "13.5px", color: "#94A3B8" }}>
              <span>33 District Drug Warehouses</span>
              <span>2,450+ PHC & CHC Clinics</span>
              <span>RMSCL Headquarters Command</span>
              <span>State Health Ledger Audit</span>
              <span>Cold-Chain Telematics (2°C-8°C)</span>
            </div>
          </div>

          {/* Col 4: Official Headquarters */}
          <div>
            <h5 style={{ fontSize: "15px", fontWeight: "800", color: "#FFFFFF", marginBottom: "20px", letterSpacing: "0.5px" }}>
              Official Headquarters
            </h5>
            <div style={{ fontSize: "13.5px", color: "#94A3B8", lineHeight: "1.65", marginBottom: "16px" }}>
              Department of Medical, Health & Family Welfare<br />
              Swasthya Bhawan, Tilak Marg, C-Scheme<br />
              Jaipur, Rajasthan 302005
            </div>
            <div style={{ fontSize: "12.5px", color: "#38BDF8", fontWeight: "600", cursor: "pointer" }} onClick={onContactClick}>
              Contact Command Center →
            </div>
          </div>

        </div>

        {/* 3. Bottom Copyright Bar */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          fontSize: "12.5px",
          color: "#94A3B8",
          boxSizing: "border-box"
        }}>
          <div>
            © 2026 Government of Rajasthan • Medical & Health Services • SwasthSetu Portal
          </div>
        </div>

      </div>
    </footer>
  );
}
