import React from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import Footer from './Footer.jsx';
import TopGovHeader from './TopGovHeader.jsx';

export default function AboutUsPage({ isDarkMode = false, onToggleTheme, onBackToHome, onLoginClick, onActsClick, onContactClick, onNotificationSelect, onUserManualClick }) {
  return (
    <div id="main-content" style={{
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      color: isDarkMode ? "#F8FAFC" : "#1E293B",
      backgroundColor: isDarkMode ? "#06152B" : "#FFFFFF",
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      
      <div>
        {/* TOP GOVERNMENT OF INDIA ACCESSIBILITY & UTILITY HEADER BAR */}
        <TopGovHeader
          isDarkMode={isDarkMode}
          onToggleTheme={onToggleTheme}
          onBackToHome={onBackToHome}
          onAboutClick={onBackToHome}
          onActsClick={onActsClick}
          onContactClick={onContactClick}
          onUserManualClick={onUserManualClick}
          onLoginClick={onLoginClick}
        />

        {/* 1. GLASSMORPHISM NAVBAR (MATCHING MAIN PAGE) */}
        <header style={{
          backgroundColor: isDarkMode ? "rgba(6, 21, 43, 0.96)" : "rgba(255, 255, 255, 0.96)",
          backdropFilter: "blur(20px) saturate(180%)",
          borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid rgba(226, 232, 240, 0.8)",
          height: "76px",
          display: "flex",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 1000
        }}>
          <div style={{ maxWidth: "100%", width: "100%", padding: "0 36px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            
            {/* Brand Logo & Title */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }} onClick={onBackToHome}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#EFF6FF",
                padding: "6px 10px",
                borderRadius: "14px",
                border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #DBEAFE"
              }}>
                <BrandLogo width={42} height={42} />
              </div>
              <div>
                <div style={{ fontSize: "25px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", letterSpacing: "-0.5px", lineHeight: "1.1" }}>
                  SwasthSetu
                </div>
                <div style={{ fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#38BDF8" : "#64748B", letterSpacing: "0.2px" }}>
                  RMSCL • Govt. of Rajasthan Portal
                </div>
              </div>
            </div>

            {/* Nav Capsule */}
            <nav style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#F8FAFC",
              padding: "6px 12px",
              borderRadius: "30px",
              border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #E2E8F0",
              boxShadow: isDarkMode ? "inset 0 1px 2px rgba(0, 0, 0, 0.3)" : "inset 0 1px 2px rgba(0, 0, 0, 0.03)"
            }}>
              {/* Home Pill */}
              <button
                onClick={onBackToHome}
                style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  color: isDarkMode ? "#CBD5E1" : "#475569",
                  backgroundColor: "transparent",
                  border: "none",
                  padding: "8px 18px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  transition: "color 0.2s"
                }}
              >
                Home
              </button>

              {/* Active About Us Pill */}
              <span style={{
                fontSize: "16px",
                fontWeight: "700",
                color: "#2563EB",
                backgroundColor: isDarkMode ? "#1E293B" : "#FFFFFF",
                padding: "8px 18px",
                borderRadius: "20px",
                boxShadow: isDarkMode ? "0 2px 8px rgba(0, 0, 0, 0.4)" : "0 2px 6px rgba(15, 23, 42, 0.08)"
              }}>
                About Us
              </span>

              <button onClick={onActsClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Acts & Rules
              </button>

              <NotificationDropdown onSelectCategory={onNotificationSelect} isDarkMode={isDarkMode} />
              <button onClick={onContactClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Contact Us
              </button>
              <button onClick={onUserManualClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Help
              </button>
            </nav>

            {/* CTA Group */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              {/* Theme Toggle Button */}
              {onToggleTheme && (
                <button
                  onClick={onToggleTheme}
                  style={{
                    backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#F1F5F9",
                    border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.18)" : "1px solid #CBD5E1",
                    color: isDarkMode ? "#FDBA74" : "#475569",
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                  title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                  <Icon name={isDarkMode ? "sun" : "moon"} style={{ width: "20px", height: "20px" }} />
                </button>
              )}

              <button
                onClick={onBackToHome}
                style={{
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#F1F5F9",
                  color: isDarkMode ? "#CBD5E1" : "#334155",
                  border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.16)" : "1px solid #CBD5E1",
                  padding: "10px 22px",
                  borderRadius: "20px",
                  fontSize: "15px",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <Icon name="arrow-left" style={{ width: "16px", height: "16px" }} /> Back to Portal
              </button>

              <button
                onClick={onLoginClick}
                style={{
                  backgroundColor: isDarkMode ? "#2563EB" : "#1E293B",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "11px 24px",
                  borderRadius: "20px",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)"
                }}
              >
                Staff Login
              </button>
            </div>

          </div>
        </header>

        {/* 2. HERBAL BANNER */}
        <div style={{
          position: "relative",
          backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.4)), url('https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "170px",
          display: "flex",
          alignItems: "center",
          overflow: "hidden"
        }}>
          {/* Top Green/Yellow Wave Accent */}
          <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "24px", pointerEvents: "none" }} viewBox="0 0 1440 24" preserveAspectRatio="none">
            <path d="M0 0C360 20 720 0 1080 18C1260 24 1380 8 1440 0V24H0V0Z" fill="#15803D" opacity="0.95" />
            <path d="M0 0C480 14 960 4 1440 12V24H0V0Z" fill="#D97706" opacity="0.8" />
          </svg>

          {/* Bottom Green/Yellow Wave Accent */}
          <svg style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "24px", pointerEvents: "none" }} viewBox="0 0 1440 24" preserveAspectRatio="none">
            <path d="M0 24C360 4 720 24 1080 6C1260 0 1380 16 1440 24V0H0V24Z" fill="#15803D" opacity="0.95" />
            <path d="M0 24C480 10 960 20 1440 12V0H0V24Z" fill="#D97706" opacity="0.8" />
          </svg>

          <div style={{ maxWidth: "100%", width: "100%", padding: "0 48px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
            {/* White Vertical Line Accent | + Title */}
            <div style={{ borderLeft: "3.5px solid #FFFFFF", paddingLeft: "16px", display: "flex", alignItems: "center" }}>
              <h1 style={{ fontSize: "32px", fontWeight: "900", color: "#FFFFFF", margin: 0, letterSpacing: "-0.3px", textShadow: "0 2px 4px rgba(0,0,0,0.5)", textTransform: "uppercase" }}>
                ABOUT DRUG CONTROL CELL
              </h1>
            </div>

            {/* Breadcrumb Navigation */}
            <div style={{ fontSize: "15px", fontWeight: "600", color: "#FFFFFF", textShadow: "0 1px 3px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ cursor: "pointer" }} onClick={onBackToHome}>Home</span>
              <span>/</span>
              <span style={{ fontWeight: "700", textTransform: "uppercase" }}>ABOUT DRUG CONTROL CELL</span>
            </div>
          </div>
        </div>

        {/* 3. MAIN BODY CONTENT */}
        <main style={{ padding: "48px 0 60px 0", backgroundColor: isDarkMode ? "#06152B" : "#FFFFFF" }}>
          <div style={{ maxWidth: "100%", width: "100%", padding: "0 36px" }}>
            
            {/* Heading with Dark Blue / Light Blue Underline */}
            <div style={{ marginBottom: "24px" }}>
              <h2 style={{ fontSize: "24px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", letterSpacing: "0.2px", margin: "0 0 8px 0", textTransform: "uppercase" }}>
                ABOUT SWASTHSETU, DEPARTMENT OF MEDICAL, HEALTH & FAMILY WELFARE
              </h2>
              <div style={{ width: "80px", height: "4px", backgroundColor: isDarkMode ? "#38BDF8" : "#1E3A8A", borderRadius: "2px" }} />
            </div>

            {/* Paragraphs */}
            <div style={{ fontSize: "17px", lineHeight: "1.85", color: isDarkMode ? "#CBD5E1" : "#334155", display: "flex", flexDirection: "column", gap: "20px", textAlign: "justify" }}>
              <p style={{ margin: 0 }}>
                The Department of Medical, Health & Family Welfare, Government of Rajasthan has instituted <strong>SwasthSetu</strong> as the flagship state digital logistics command framework to administer, monitor, and regulate essential medicine distribution across all 33 districts of Rajasthan. Operated under the Rajasthan Medical Services Corporation Limited (RMSCL), the platform deals directly with the supply chain provisions of the National Free Drug Service Initiative (NFDSI) and statutory FEFO (First-Expiry-First-Out) guidelines to ensure zero stockouts and uncompromised drug quality in rural healthcare centers.
              </p>

              <p style={{ margin: 0 }}>
                SwasthSetu coordinates seamlessly between District Drug Warehouses (DDW), State Quality Control Laboratories, and over 2,450 Primary Health Centers (PHCs) and Community Health Centers (CHCs). The system automates indent requisitions, monitors cold-chain IoT temperature telemetry (2°C to 8°C) for vaccines, and provides digital Proof-of-Delivery verification via batch QR scanning. By integrating AI-driven seasonal demand forecasting and automated redistribution engines, the cell prevents medicine expiration and guarantees transparent availability of life-saving essential drugs across remote desert, hilly, and tribal regions of Rajasthan.
              </p>

              <p style={{ margin: 0 }}>
                The Drug Control & Quality Logistics Cell interacts continuously with the Central Drug Standard Control Organization (CDSCO), Central Drug Inspectors, Directorate General of Foreign Trade (DGFT), and State Licensing Authorities for batch quality compliance, lab safety certifications, WHO-GMP standards, and supplier SLA tracking. In order to oversee effective implementation of the Drugs & Cosmetics Rules regarding approval of drug testing institutions by the State Licensing Authorities, Technical Officers of the Ministry have been notified to undertake joint inspections and report directly to the designated state healthcare authority.
              </p>

              <p style={{ margin: 0 }}>
                Equipped with an offline-first synchronization engine, SwasthSetu ensures continuous operational reliability even in low-bandwidth rural clinics. The portal provides real-time audit logs, automated stock transfer advisories, and direct digital integration with state health inventory databases, establishing a transparent, zero-leakage, and resilient healthcare supply chain across the State of Rajasthan.
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* 4. FOOTER */}
      <Footer
        isDarkMode={isDarkMode}
        onBackToHome={onBackToHome}
        onAboutClick={() => {}}
        onActsClick={onActsClick}
        onContactClick={onContactClick}
        onUserManualClick={onBackToHome}
      />

    </div>
  );
}
