import React, { useState } from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import Footer from './Footer.jsx';
import TopGovHeader from './TopGovHeader.jsx';

export default function UserManualPage({
  isDarkMode = false,
  onToggleTheme,
  onBackToHome,
  onAboutClick,
  onActsClick,
  onNotificationSelect,
  onContactClick,
  onLoginClick,
  triggerToast
}) {
  const [activeTab, setActiveTab] = useState('Documents');
  const [selectedCard, setSelectedCard] = useState('Surrender');

  const manualCategories = [
    { id: 'intro', title: 'Introduction', icon: 'file-text', color: '#2563EB', bg: '#EFF6FF' },
    { id: 'reg', title: 'Registration', icon: 'user-plus', color: '#059669', bg: '#ECFDF5' },
    { id: 'change_pwd', title: 'Change Password', icon: 'key', color: '#D97706', bg: '#FEF3C7' },
    { id: 'forgot_pwd', title: 'Forgot Password', icon: 'lock', color: '#DC2626', bg: '#FEF2F2' },
    { id: 'fresh_asu', title: 'Fresh License ASU', icon: 'award', color: '#7C3AED', bg: '#F5F3FF' },
    { id: 'fresh_hom', title: 'Fresh License HOM', icon: 'shield-check', color: '#0284C7', bg: '#F0F9FF' },
    { id: 'fresh_ptl', title: 'Fresh License PTL', icon: 'file-check', color: '#059669', bg: '#ECFDF5' },
    { id: 'fresh_sales', title: 'Fresh License Sales', icon: 'shopping-bag', color: '#2563EB', bg: '#EFF6FF' },
    { id: 'legacy_asu', title: 'Legacy License ASU', icon: 'archive', color: '#65A30D', bg: '#F7FEE7' },
    { id: 'legacy_hom', title: 'Legacy License HOM', icon: 'folder', color: '#0891B2', bg: '#ECFEFF' },
    { id: 'legacy_ptl', title: 'Legacy License PTL', icon: 'file-text', color: '#D97706', bg: '#FEF3C7' },
    { id: 'legacy_sales', title: 'Legacy License Sales', icon: 'truck', color: '#4F46E5', bg: '#EEF2FF' },
    { id: 'cert', title: 'Certificates', icon: 'award', color: '#059669', bg: '#ECFDF5' },
    { id: 'add_prod', title: 'Additional Product/Revised Product', icon: 'package', color: '#EA580C', bg: '#FFEDD5' },
    { id: 'add_tp', title: 'Additional TP', icon: 'layers', color: '#0284C7', bg: '#F0F9FF' },
    { id: 'surrender', title: 'Surrender', icon: 'flag', color: '#2563EB', bg: '#EFF6FF' },
    { id: 'amendment', title: 'Amendment', icon: 'edit', color: '#7C3AED', bg: '#F5F3FF' },
    { id: 'renewal', title: 'Retention/Renewal', icon: 'refresh-cw', color: '#059669', bg: '#ECFDF5' },
    { id: 'verification', title: 'Verification', icon: 'check-circle', color: '#D97706', bg: '#FEF3C7' },
  ];

  const videoTutorials = [
    { id: 'v1', title: 'Portal Overview & Navigation Guide', duration: '4:15 min', views: '12.4k' },
    { id: 'v2', title: 'How to Submit Fresh License Application', duration: '6:30 min', views: '8.9k' },
    { id: 'v3', title: 'Legacy License Migration Workflow', duration: '5:45 min', views: '15.2k' },
    { id: 'v4', title: 'Certificate Verification & Renewal Process', duration: '3:50 min', views: '6.1k' },
  ];

  const handleCardClick = (item) => {
    setSelectedCard(item.title);
    if (triggerToast) {
      triggerToast(`Opening user manual document for "${item.title}"`, 'info');
    }
  };

  return (
    <div id="main-content" style={{
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      color: isDarkMode ? "#F8FAFC" : "#1E293B",
      backgroundColor: isDarkMode ? "#06152B" : "#F8FAFC",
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
          onAboutClick={onAboutClick}
          onActsClick={onActsClick}
          onContactClick={onContactClick}
          onLoginClick={onLoginClick}
        />

        {/* 1. GLASSMORPHISM NAVBAR */}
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

              <button onClick={onAboutClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                About Us
              </button>

              <button onClick={onActsClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Acts & Rules
              </button>

              <NotificationDropdown onSelectCategory={onNotificationSelect} isDarkMode={isDarkMode} />

              <button onClick={onContactClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Contact Us
              </button>

              <span style={{
                fontSize: "16px",
                fontWeight: "700",
                color: "#2563EB",
                backgroundColor: isDarkMode ? "#1E293B" : "#FFFFFF",
                padding: "8px 18px",
                borderRadius: "20px",
                boxShadow: isDarkMode ? "0 2px 8px rgba(0, 0, 0, 0.4)" : "0 2px 6px rgba(15, 23, 42, 0.08)"
              }}>
                Help
              </span>
            </nav>

            {/* CTA Group */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {/* Theme Toggle Button */}
              {onToggleTheme && (
                <button
                  onClick={onToggleTheme}
                  style={{
                    backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#F1F5F9",
                    border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.18)" : "1px solid #CBD5E1",
                    color: isDarkMode ? "#FDBA74" : "#475569",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                  title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                  <Icon name={isDarkMode ? "sun" : "moon"} style={{ width: "16px", height: "16px" }} />
                </button>
              )}

              <button
                onClick={onBackToHome}
                style={{
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#F1F5F9",
                  color: isDarkMode ? "#CBD5E1" : "#334155",
                  border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.16)" : "1px solid #CBD5E1",
                  padding: "8px 18px",
                  borderRadius: "20px",
                  fontSize: "12.5px",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                <Icon name="arrow-left" style={{ width: "14px", height: "14px" }} /> Back to Portal
              </button>

              <button
                onClick={onLoginClick}
                style={{
                  backgroundColor: "#1E293B",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "9px 20px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer"
                }}
              >
                Staff Login
              </button>
            </div>
          </div>
        </header>

        {/* 2. HERBAL BANNER (MATCHING USER SCREENSHOT EXACTLY) */}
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
            <div style={{ borderLeft: "3px solid #FFFFFF", paddingLeft: "14px", display: "flex", alignItems: "center" }}>
              <h1 style={{ fontSize: "28px", fontWeight: "900", color: "#FFFFFF", margin: 0, letterSpacing: "-0.3px", textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>
                User Manual
              </h1>
            </div>

            {/* Breadcrumb Navigation */}
            <div style={{ fontSize: "13.5px", fontWeight: "600", color: "#FFFFFF", textShadow: "0 1px 3px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ cursor: "pointer" }} onClick={onBackToHome}>Home</span>
              <span>/</span>
              <span style={{ fontWeight: "700" }}>User Manual</span>
            </div>
          </div>
        </div>

        {/* 3. MAIN USER MANUAL CONTENT SECTION (MATCHING SCREENSHOT) */}
        <main style={{ padding: "36px 48px 60px 48px" }}>
          
          {/* Section Heading with Dark Blue Underline */}
          <div style={{ marginBottom: "20px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0F172A", margin: "0 0 8px 0" }}>
              User Manual
            </h2>
            <div style={{ width: "50px", height: "3.5px", backgroundColor: "#0F2942", borderRadius: "2px" }} />
          </div>

          {/* Documents / Videos Tab Toggle */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "28px" }}>
            <button
              onClick={() => setActiveTab('Documents')}
              style={{
                backgroundColor: activeTab === 'Documents' ? "#06152B" : "#FFFFFF",
                color: activeTab === 'Documents' ? "#FFFFFF" : "#0F172A",
                border: activeTab === 'Documents' ? "none" : "1px solid #94A3B8",
                padding: "7px 20px",
                borderRadius: "5px",
                fontSize: "13px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: activeTab === 'Documents' ? "0 2px 6px rgba(6, 21, 43, 0.2)" : "none",
                transition: "all 0.2s ease"
              }}
            >
              Documents
            </button>

            <button
              onClick={() => setActiveTab('Videos')}
              style={{
                backgroundColor: activeTab === 'Videos' ? "#06152B" : "#FFFFFF",
                color: activeTab === 'Videos' ? "#FFFFFF" : "#0F172A",
                border: activeTab === 'Videos' ? "none" : "1px solid #94A3B8",
                padding: "7px 20px",
                borderRadius: "5px",
                fontSize: "13px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: activeTab === 'Videos' ? "0 2px 6px rgba(6, 21, 43, 0.2)" : "none",
                transition: "all 0.2s ease"
              }}
            >
              Videos
            </button>
          </div>

          {/* Tab Content 1: Documents Grid */}
          {activeTab === 'Documents' && (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: "18px"
            }}>
              {manualCategories.map((cat) => {
                const isSelected = selectedCard === cat.title;
                return (
                  <div
                    key={cat.id}
                    onClick={() => handleCardClick(cat)}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "14px",
                      border: isSelected ? "2px solid #3B82F6" : "1px solid #E2E8F0",
                      padding: "22px 14px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      cursor: "pointer",
                      boxShadow: isSelected
                        ? "0 10px 25px -5px rgba(59, 130, 246, 0.25), 0 0 0 1px rgba(59, 130, 246, 0.3)"
                        : "0 2px 8px rgba(15, 23, 42, 0.04)",
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      minHeight: "120px"
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = "#93C5FD";
                        e.currentTarget.style.transform = "translateY(-3px)";
                        e.currentTarget.style.boxShadow = "0 8px 20px rgba(15, 23, 42, 0.08)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = "#E2E8F0";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.04)";
                      }
                    }}
                  >
                    {/* Icon Badge */}
                    <div style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: cat.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "12px",
                      boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.05)"
                    }}>
                      <Icon name={cat.icon} style={{ width: "20px", height: "20px", color: cat.color }} />
                    </div>

                    {/* Card Title */}
                    <div style={{
                      fontSize: "12.5px",
                      fontWeight: isSelected ? "800" : "600",
                      color: isSelected ? "#1E40AF" : "#334155",
                      lineHeight: "1.35",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    }}>
                      {cat.title}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab Content 2: Video Guides Grid */}
          {activeTab === 'Videos' && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
              {videoTutorials.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => triggerToast && triggerToast(`Playing tutorial: "${vid.title}"`, 'info')}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "14px",
                    border: "1px solid #E2E8F0",
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
                    transition: "all 0.25s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 12px 24px rgba(15, 23, 42, 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.04)";
                  }}
                >
                  <div style={{
                    height: "140px",
                    backgroundColor: "#0F172A",
                    backgroundImage: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative"
                  }}>
                    <div style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      color: "#2563EB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "20px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)"
                    }}>
                      ▶
                    </div>
                    <span style={{
                      position: "absolute",
                      bottom: "10px",
                      right: "12px",
                      backgroundColor: "rgba(0,0,0,0.75)",
                      color: "#FFFFFF",
                      fontSize: "11px",
                      fontWeight: "700",
                      padding: "2px 8px",
                      borderRadius: "4px"
                    }}>
                      {vid.duration}
                    </span>
                  </div>
                  <div style={{ padding: "16px" }}>
                    <div style={{ fontSize: "14px", fontWeight: "700", color: "#0F172A", marginBottom: "8px", lineHeight: "1.4" }}>
                      {vid.title}
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748B", display: "flex", alignItems: "center", gap: "6px" }}>
                      <span>👁️ {vid.views} views</span>
                      <span>•</span>
                      <span>Official HD Video</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>

      {/* 4. FOOTER */}
      <Footer
        isDarkMode={isDarkMode}
        onBackToHome={onBackToHome}
        onAboutClick={onAboutClick}
        onActsClick={onActsClick}
        onContactClick={onContactClick}
        onUserManualClick={() => setActiveTab('Documents')}
        triggerToast={triggerToast}
      />
    </div>
  );
}
