import React, { useState } from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import Footer from './Footer.jsx';
import TopGovHeader from './TopGovHeader.jsx';

export default function ContactUsPage({
  isDarkMode = false,
  onToggleTheme,
  onBackToHome,
  onAboutClick,
  onActsClick,
  onNotificationSelect,
  onUserManualClick,
  onLoginClick,
  triggerToast
}) {
  const [activeTab, setActiveTab] = useState('form'); // 'form' | 'corporate' | 'district' | 'helpdesks'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'General Inquiry',
    facilityId: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (triggerToast) triggerToast('Please fill in all required fields.', 'warning');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (triggerToast) {
        triggerToast(`Your ticket #${formData.department.substring(0, 3).toUpperCase()}-2026-${Math.floor(1000 + Math.random() * 9000)} has been logged successfully!`, 'success');
      }
      setFormData({ name: '', email: '', department: 'General Inquiry', facilityId: '', subject: '', message: '' });
    }, 800);
  };

  const districtWarehouses = [
    {
      name: "Jaipur District Drug Warehouse (DDW 01)",
      zone: "Jaipur Division",
      officer: "Dr. Arvind Sharma (Dy. Director Logistics)",
      address: "SMS Hospital Campus, Jawahar Lal Nehru Marg, Jaipur, Rajasthan - 302004",
      phone: "+91 141-2560112",
      fax: "+91 141-2560113",
      email: "ddw.jaipur@swasthsetu.gov.in",
      capacity: "65,000 cu. ft (Cold Chain Active)",
      phcCount: "385 Connected Health Facilities"
    },
    {
      name: "Jodhpur Regional Drug Warehouse (DDW 02)",
      zone: "Marwar & Western Zone",
      officer: "Dr. M. L. Gehlot (Sr. Medical Store Officer)",
      address: "MDM Hospital Campus, Shastri Nagar, Jodhpur, Rajasthan - 342003",
      phone: "+91 291-2434500",
      fax: "+91 291-2434501",
      email: "ddw.jodhpur@swasthsetu.gov.in",
      capacity: "52,000 cu. ft (Reefer Hub)",
      phcCount: "420 Connected Health Facilities"
    },
    {
      name: "Udaipur Tribal Logistics Hub (DDW 03)",
      zone: "Mewar & Tribal Belt",
      officer: "Dr. S. K. Meena (Logistics Head)",
      address: "Maharana Bhupal Hospital Campus, Court Circle, Udaipur, Rajasthan - 313001",
      phone: "+91 294-2410022",
      fax: "+91 294-2410023",
      email: "ddw.udaipur@swasthsetu.gov.in",
      capacity: "48,000 cu. ft (Hill Route Hub)",
      phcCount: "310 Connected Health Facilities"
    },
    {
      name: "Kota Industrial & Pharma Depot (DDW 04)",
      zone: "Hadoti Zone",
      officer: "Er. R. P. Gupta (Cold Chain In-Charge)",
      address: "MBS Hospital Campus, Nayapura, Kota, Rajasthan - 324001",
      phone: "+91 744-2321188",
      fax: "+91 744-2321189",
      email: "ddw.kota@swasthsetu.gov.in",
      capacity: "42,000 cu. ft (Thermal Telematics Active)",
      phcCount: "295 Connected Health Facilities"
    },
    {
      name: "Bikaner Desert Logistics Command (DDW 05)",
      zone: "North Desert Belt",
      officer: "Dr. Vijay Bishnoi (Warehouse Manager)",
      address: "PBM Hospital Campus, Bikaner, Rajasthan - 334001",
      phone: "+91 151-2220199",
      fax: "+91 151-2220200",
      email: "ddw.bikaner@swasthsetu.gov.in",
      capacity: "50,000 cu. ft (Solar Backup Powered)",
      phcCount: "340 Connected Health Facilities"
    },
    {
      name: "Ajmer Central Division DDW (DDW 06)",
      zone: "Central Rajasthan",
      officer: "Dr. Sunita Verma (Supply Officer)",
      address: "JLN Hospital Campus, Ajmer, Rajasthan - 305001",
      phone: "+91 145-2621040",
      fax: "+91 145-2621041",
      email: "ddw.ajmer@swasthsetu.gov.in",
      capacity: "45,000 cu. ft (Central Transit Hub)",
      phcCount: "360 Connected Health Facilities"
    }
  ];

  const specializedDesks = [
    {
      title: "24/7 Cold-Chain & Telematics Control Cell",
      badge: "THERMAL EMERGENCIES",
      icon: "activity",
      color: isDarkMode ? "#38BDF8" : "#0284C7",
      desc: "Live IoT temperature sensor excursions, Reefer van breakdowns & GPS tracking alerts.",
      phone: "+91 141-2228800 (Ext. 4)",
      email: "coldchain.alert@swasthsetu.gov.in",
      hours: "24/7 Non-Stop Active Monitoring"
    },
    {
      title: "e-Aushadhi Portal Technical Helpdesk",
      badge: "SOFTWARE & ACCESS",
      icon: "cpu",
      color: isDarkMode ? "#2DD4BF" : "#0D9488",
      desc: "System login assistance, indent entry errors, stock reconciliation & API integration.",
      phone: "+91 141-2229900",
      email: "e-aushadhi@gov.in",
      hours: "Mon - Sat: 9:00 AM to 7:00 PM"
    },
    {
      title: "FEFO Quality & Near-Expiry Safeguard Desk",
      badge: "EXPIRED DRUG AUDIT",
      icon: "shield-check",
      color: isDarkMode ? "#F59E0B" : "#D97706",
      desc: "Automated near-expiry stock re-routing, quality lab test approvals & batch quarantine.",
      phone: "+91 141-2223344",
      email: "fefo.audit@swasthsetu.gov.in",
      hours: "Mon - Sat: 9:30 AM to 6:00 PM"
    },
    {
      title: "Drone & Emergency Air-Dispatch Cell",
      badge: "RAPID AIRLIFT DISPATCH",
      icon: "truck",
      color: isDarkMode ? "#F87171" : "#DC2626",
      desc: "Urgent snake anti-venom, rare blood plasma & flood-hit emergency medical drops.",
      phone: "1800-180-6127 (Toll-Free)",
      email: "airlift.dispatch@swasthsetu.gov.in",
      hours: "24/7 Emergency Medical Response"
    }
  ];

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
          onContactClick={onBackToHome}
          onUserManualClick={onUserManualClick}
          onLoginClick={onLoginClick}
        />

        {/* 1. GLASSMORPHISM NAVBAR */}
        <header style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          backgroundColor: isDarkMode ? "rgba(6, 21, 43, 0.85)" : "rgba(255, 255, 255, 0.85)",
          borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
          boxShadow: isDarkMode ? "0 10px 30px rgba(0,0,0,0.5)" : "0 10px 30px rgba(37, 99, 235, 0.06)",
          padding: "16px 40px",
          transition: "all 0.3s ease"
        }}>
          <div style={{
            maxWidth: "100%",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            {/* Logo */}
            <div
              onClick={onBackToHome}
              style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
            >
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

              <span style={{
                fontSize: "16px",
                fontWeight: "700",
                color: "#2563EB",
                backgroundColor: isDarkMode ? "#1E293B" : "#FFFFFF",
                padding: "8px 18px",
                borderRadius: "20px",
                boxShadow: isDarkMode ? "0 2px 8px rgba(0, 0, 0, 0.4)" : "0 2px 6px rgba(15, 23, 42, 0.08)"
              }}>
                Contact Us
              </span>

              <button
                onClick={onUserManualClick}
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
                  backgroundColor: "#1E293B",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "11px 24px",
                  borderRadius: "20px",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer"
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
          backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.65), rgba(15, 23, 42, 0.75)), url('https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "50px 0 54px 0",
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

          <div style={{ maxWidth: "100%", padding: "0 48px", zIndex: 2, position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ borderLeft: "4px solid #38BDF8", paddingLeft: "16px" }}>
                <h1 style={{ fontSize: "32px", fontWeight: "900", color: "#FFFFFF", margin: 0, letterSpacing: "-0.3px" }}>
                  SwasthSetu Contact Directory & Support Hubs
                </h1>
                <p style={{ fontSize: "14px", color: "#E2E8F0", margin: "6px 0 0 0", fontWeight: "500" }}>
                  Official Contact Channels for RMSCL Secretariat, District Drug Warehouses & 24/7 Technical Desks
                </p>
              </div>

              {/* Breadcrumb Navigation */}
              <div style={{ fontSize: "13.5px", fontWeight: "600", color: "#FFFFFF", display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ cursor: "pointer" }} onClick={onBackToHome}>Home</span>
                <span>/</span>
                <span style={{ fontWeight: "700", color: "#38BDF8" }}>Contact Us</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. MAIN CONTENT AREA - CONDITIONAL RENDER BASED ON ACTIVE TAB */}
        <main style={{ maxWidth: "100%", padding: "36px 48px 60px 48px", width: "100%", boxSizing: "border-box" }}>

          {/* 3. MULTI-CATEGORY TAB SELECTOR BAR (GRIEVANCE FORM FIRST AS REQUESTED) */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
            padding: "8px",
            borderRadius: "16px",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #CBD5E1",
            boxShadow: isDarkMode ? "0 10px 30px rgba(0, 0, 0, 0.4)" : "0 6px 20px rgba(15, 23, 42, 0.06)",
            marginBottom: "36px",
            overflowX: "auto"
          }}>
            <button
              onClick={() => setActiveTab('form')}
              style={{
                flex: 1,
                padding: "12px 20px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: activeTab === 'form' ? (isDarkMode ? "#2563EB" : "#1E293B") : "transparent",
                color: activeTab === 'form' ? "#FFFFFF" : (isDarkMode ? "#CBD5E1" : "#475569"),
                fontSize: "13.5px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                boxShadow: activeTab === 'form' ? "0 4px 12px rgba(0,0,0,0.15)" : "none"
              }}
            >
              <span>📝</span> Submit Grievance / Indent Inquiry
            </button>

            <button
              onClick={() => setActiveTab('corporate')}
              style={{
                flex: 1,
                padding: "12px 20px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: activeTab === 'corporate' ? (isDarkMode ? "#2563EB" : "#1E293B") : "transparent",
                color: activeTab === 'corporate' ? "#FFFFFF" : (isDarkMode ? "#CBD5E1" : "#475569"),
                fontSize: "13.5px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                boxShadow: activeTab === 'corporate' ? "0 4px 12px rgba(0,0,0,0.15)" : "none"
              }}
            >
              <span>🏢</span> Corporate & State HQ Office
            </button>

            <button
              onClick={() => setActiveTab('district')}
              style={{
                flex: 1,
                padding: "12px 20px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: activeTab === 'district' ? (isDarkMode ? "#2563EB" : "#1E293B") : "transparent",
                color: activeTab === 'district' ? "#FFFFFF" : (isDarkMode ? "#CBD5E1" : "#475569"),
                fontSize: "13.5px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                boxShadow: activeTab === 'district' ? "0 4px 12px rgba(0,0,0,0.15)" : "none"
              }}
            >
              <span>📍</span> Local District Warehouses (DDWs)
            </button>

            <button
              onClick={() => setActiveTab('helpdesks')}
              style={{
                flex: 1,
                padding: "12px 20px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: activeTab === 'helpdesks' ? (isDarkMode ? "#2563EB" : "#1E293B") : "transparent",
                color: activeTab === 'helpdesks' ? "#FFFFFF" : (isDarkMode ? "#CBD5E1" : "#475569"),
                fontSize: "13.5px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
                boxShadow: activeTab === 'helpdesks' ? "0 4px 12px rgba(0,0,0,0.15)" : "none"
              }}
            >
              <span>🛠️</span> Technical & Emergency Desks
            </button>
          </div>

          {/* TAB 1: CORPORATE & STATE HQ OFFICE (WITH BUILDING FEATURE PHOTO LIKE REFERENCE SCREENSHOT 1) */}
          {activeTab === 'corporate' && (
            <div style={{
              backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
              borderRadius: "24px",
              border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
              boxShadow: isDarkMode ? "0 20px 50px rgba(0, 0, 0, 0.5)" : "0 10px 30px rgba(15, 23, 42, 0.06)",
              padding: "36px",
              transition: "all 0.3s ease"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px", borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0", paddingBottom: "16px" }}>
                <span style={{ fontSize: "24px" }}>🎯</span>
                <h2 style={{ fontSize: "22px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>
                  State Secretariat Headquarters (RMSCL Corporate Office)
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "40px", alignItems: "center" }}>
                {/* Left Column: Office Details & Contact Cards */}
                <div>
                  <div style={{ fontSize: "20px", fontWeight: "900", color: isDarkMode ? "#38BDF8" : "#2563EB", marginBottom: "8px" }}>
                    Rajasthan Medical Services Corporation Ltd. (RMSCL)
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", lineHeight: "1.6", marginBottom: "24px" }}>
                    Department of Medical, Health & Family Welfare, Government of Rajasthan.<br />
                    Centralized Procurement, Cold-Chain Telematics & Digital Supply Chain Command Center.
                  </div>

                  {/* Details List */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {/* Address */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                      <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: isDarkMode ? "rgba(56, 189, 248, 0.15)" : "#EFF6FF", border: isDarkMode ? "1px solid rgba(56, 189, 248, 0.3)" : "1px solid #DBEAFE", display: "flex", alignItems: "center", justifyContent: "center", color: isDarkMode ? "#38BDF8" : "#2563EB", fontSize: "18px", flexShrink: 0 }}>
                        📍
                      </div>
                      <div>
                        <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#94A3B8" : "#64748B", textTransform: "uppercase" }}>Corporate Address</div>
                        <div style={{ fontSize: "14px", fontWeight: "700", color: isDarkMode ? "#F8FAFC" : "#0F172A", marginTop: "2px" }}>
                          Swasthya Bhawan, Tilak Marg, C-Scheme, Jaipur, Rajasthan - 302005
                        </div>
                      </div>
                    </div>

                    {/* Phone & Fax */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                        <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: isDarkMode ? "rgba(45, 212, 191, 0.15)" : "#CCFBF1", border: isDarkMode ? "1px solid rgba(45, 212, 191, 0.3)" : "1px solid #99F6E4", display: "flex", alignItems: "center", justifyContent: "center", color: isDarkMode ? "#2DD4BF" : "#0D9488", fontSize: "18px", flexShrink: 0 }}>
                          📞
                        </div>
                        <div>
                          <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#94A3B8" : "#64748B", textTransform: "uppercase" }}>Phone (Exchange)</div>
                          <div style={{ fontSize: "14px", fontWeight: "700", color: isDarkMode ? "#F8FAFC" : "#0F172A", marginTop: "2px" }}>
                            +91 141-2227728<br />
                            +91 141-2227729
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                        <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: isDarkMode ? "rgba(192, 132, 252, 0.15)" : "#F3E8FF", border: isDarkMode ? "1px solid rgba(192, 132, 252, 0.3)" : "1px solid #E9D5FF", display: "flex", alignItems: "center", justifyContent: "center", color: isDarkMode ? "#C084FC" : "#7C3AED", fontSize: "18px", flexShrink: 0 }}>
                          📠
                        </div>
                        <div>
                          <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#94A3B8" : "#64748B", textTransform: "uppercase" }}>Fax Control</div>
                          <div style={{ fontSize: "14px", fontWeight: "700", color: isDarkMode ? "#F8FAFC" : "#0F172A", marginTop: "2px" }}>
                            +91 141-2227730
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Email & 24/7 Hotline */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                        <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: isDarkMode ? "rgba(52, 211, 153, 0.15)" : "#D1FAE5", border: isDarkMode ? "1px solid rgba(52, 211, 153, 0.3)" : "1px solid #A7F3D0", display: "flex", alignItems: "center", justifyContent: "center", color: isDarkMode ? "#34D399" : "#059669", fontSize: "18px", flexShrink: 0 }}>
                          ✉️
                        </div>
                        <div>
                          <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#94A3B8" : "#64748B", textTransform: "uppercase" }}>Official Email</div>
                          <div style={{ fontSize: "13.5px", fontWeight: "700", color: isDarkMode ? "#38BDF8" : "#2563EB", marginTop: "2px" }}>
                            rmsc.jaipur@rajasthan.gov.in
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                        <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: isDarkMode ? "rgba(248, 113, 113, 0.15)" : "#FEE2E2", border: isDarkMode ? "1px solid rgba(248, 113, 113, 0.3)" : "1px solid #FCA5A5", display: "flex", alignItems: "center", justifyContent: "center", color: isDarkMode ? "#F87171" : "#DC2626", fontSize: "18px", flexShrink: 0 }}>
                          🚨
                        </div>
                        <div>
                          <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#F87171" : "#DC2626", textTransform: "uppercase" }}>24/7 Hotline</div>
                          <div style={{ fontSize: "14px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", marginTop: "2px" }}>
                            1800-SWASTH-LOGISTICS
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: High Quality Building Showcase (Matching Reference Screenshot 1) */}
                <div style={{ position: "relative" }}>
                  <div style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    border: isDarkMode ? "2px solid rgba(56, 189, 248, 0.3)" : "2px solid #E2E8F0",
                    boxShadow: isDarkMode ? "0 15px 35px rgba(0, 0, 0, 0.6)" : "0 12px 28px rgba(15, 23, 42, 0.12)"
                  }}>
                    <img
                      src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1000&q=80"
                      alt="Swasthya Bhawan RMSCL Secretariat Building"
                      style={{ width: "100%", height: "320px", objectFit: "cover", display: "block" }}
                    />
                    <div style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.95)" : "rgba(255, 255, 255, 0.95)",
                      padding: "14px 20px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}>
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A" }}>
                          Swasthya Bhawan Command Secretariat
                        </div>
                        <div style={{ fontSize: "11px", color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>
                          Tilak Marg, C-Scheme, Jaipur
                        </div>
                      </div>
                      <span style={{
                        backgroundColor: "#10B981",
                        color: "#FFFFFF",
                        fontSize: "10.5px",
                        fontWeight: "800",
                        padding: "4px 10px",
                        borderRadius: "12px"
                      }}>
                        ● ACTIVE HQ
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LOCAL DISTRICT WAREHOUSES GRID (MATCHING REFERENCE SCREENSHOT 2) */}
          {activeTab === 'district' && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <div>
                  <h2 style={{ fontSize: "22px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>
                    District Drug Warehouses (DDW Regional Contacts)
                  </h2>
                  <p style={{ fontSize: "13px", color: isDarkMode ? "#CBD5E1" : "#64748B", margin: "4px 0 0 0" }}>
                    Direct lines to 33 District Drug Hub In-Charges & Logistics Nodal Officers across Rajasthan.
                  </p>
                </div>
                <div style={{
                  backgroundColor: isDarkMode ? "rgba(56, 189, 248, 0.12)" : "#EFF6FF",
                  color: isDarkMode ? "#38BDF8" : "#2563EB",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "800"
                }}>
                  33 DISTRICT HUBS ONLINE
                </div>
              </div>

              {/* Grid of District Warehouse Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
                {districtWarehouses.map((wh, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
                      borderRadius: "18px",
                      border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.12)" : "1.5px solid #E2E8F0",
                      padding: "24px",
                      boxShadow: isDarkMode ? "0 10px 30px rgba(0, 0, 0, 0.4)" : "0 6px 20px rgba(15, 23, 42, 0.05)",
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.borderColor = isDarkMode ? "#38BDF8" : "#2563EB";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.12)" : "#E2E8F0";
                    }}
                  >
                    <div>
                      {/* Zone Pill & Title */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                        <span style={{
                          backgroundColor: isDarkMode ? "rgba(56, 189, 248, 0.15)" : "#EFF6FF",
                          color: isDarkMode ? "#38BDF8" : "#2563EB",
                          fontSize: "10px",
                          fontWeight: "800",
                          padding: "3px 8px",
                          borderRadius: "10px",
                          textTransform: "uppercase"
                        }}>
                          {wh.zone}
                        </span>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: "#10B981" }}>● 24/7 Dispatch</span>
                      </div>

                      <h3 style={{ fontSize: "16px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: "0 0 12px 0", lineHeight: "1.3" }}>
                        {wh.name}
                      </h3>

                      {/* Officer */}
                      <div style={{ fontSize: "12.5px", fontWeight: "700", color: isDarkMode ? "#38BDF8" : "#0284C7", marginBottom: "14px" }}>
                        👤 {wh.officer}
                      </div>

                      {/* Address */}
                      <div style={{ fontSize: "12px", color: isDarkMode ? "#CBD5E1" : "#475569", lineHeight: "1.5", marginBottom: "16px", minHeight: "36px" }}>
                        📍 {wh.address}
                      </div>

                      {/* Phone & Fax Table (Like Reference Screenshot 2) */}
                      <div style={{
                        borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #F1F5F9",
                        borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #F1F5F9",
                        padding: "10px 0",
                        margin: "12px 0",
                        fontSize: "12px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px"
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>Phone Direct:</span>
                          <span style={{ color: isDarkMode ? "#FFFFFF" : "#0F172A", fontWeight: "700" }}>{wh.phone}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>Fax Control:</span>
                          <span style={{ color: isDarkMode ? "#FFFFFF" : "#0F172A", fontWeight: "700" }}>{wh.fax}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>Email Hub:</span>
                          <span style={{ color: isDarkMode ? "#60A5FA" : "#2563EB", fontWeight: "700" }}>{wh.email}</span>
                        </div>
                      </div>
                    </div>

                    {/* Footer Storage Badge */}
                    <div style={{
                      backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "#F8FAFC",
                      padding: "8px 12px",
                      borderRadius: "10px",
                      fontSize: "11px",
                      fontWeight: "700",
                      color: isDarkMode ? "#94A3B8" : "#64748B",
                      display: "flex",
                      justifyContent: "space-between"
                    }}>
                      <span>📦 {wh.capacity}</span>
                      <span>🏥 {wh.phcCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TECHNICAL HELPDESKS & EMERGENCY DESKS GRID */}
          {activeTab === 'helpdesks' && (
            <div>
              <div style={{ marginBottom: "24px" }}>
                <h2 style={{ fontSize: "22px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>
                  Specialized Technical & Emergency Desks
                </h2>
                <p style={{ fontSize: "13px", color: isDarkMode ? "#CBD5E1" : "#64748B", margin: "4px 0 0 0" }}>
                  Dedicated hotlines for Cold-Chain Telematics, e-Aushadhi Portal Bugs, FEFO Expiry Audits & Emergency Drone Airlifts.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                {specializedDesks.map((desk, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
                      borderRadius: "20px",
                      border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.12)" : "1.5px solid #E2E8F0",
                      padding: "28px",
                      boxShadow: isDarkMode ? "0 12px 35px rgba(0, 0, 0, 0.4)" : "0 8px 24px rgba(15, 23, 42, 0.06)",
                      display: "flex",
                      gap: "20px"
                    }}
                  >
                    <div style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      backgroundColor: `${desk.color}20`,
                      border: `1.5px solid ${desk.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: desk.color,
                      flexShrink: 0
                    }}>
                      <Icon name={desk.icon} style={{ width: "26px", height: "26px" }} />
                    </div>

                    <div style={{ flex: 1 }}>
                      <span style={{
                        backgroundColor: `${desk.color}20`,
                        color: desk.color,
                        fontSize: "10px",
                        fontWeight: "800",
                        padding: "3px 8px",
                        borderRadius: "10px",
                        letterSpacing: "0.5px"
                      }}>
                        {desk.badge}
                      </span>

                      <h3 style={{ fontSize: "17px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: "8px 0 6px 0" }}>
                        {desk.title}
                      </h3>

                      <p style={{ fontSize: "12.5px", color: isDarkMode ? "#CBD5E1" : "#475569", lineHeight: "1.5", margin: "0 0 16px 0" }}>
                        {desk.desc}
                      </p>

                      <div style={{
                        backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.6)" : "#F8FAFC",
                        borderRadius: "12px",
                        padding: "12px 14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "12.5px"
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>Direct Hotline:</span>
                          <span style={{ color: isDarkMode ? "#FFFFFF" : "#0F172A", fontWeight: "800" }}>{desk.phone}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>Email Support:</span>
                          <span style={{ color: isDarkMode ? "#38BDF8" : "#2563EB", fontWeight: "700" }}>{desk.email}</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600" }}>Operating Hours:</span>
                          <span style={{ color: "#10B981", fontWeight: "700" }}>● {desk.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: GRIEVANCE & INDENT INQUIRY FORM */}
          {activeTab === 'form' && (
            <div style={{
              backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
              borderRadius: "24px",
              border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
              boxShadow: isDarkMode ? "0 20px 50px rgba(0, 0, 0, 0.5)" : "0 10px 30px rgba(15, 23, 42, 0.06)",
              padding: "40px 48px"
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "50px", alignItems: "start" }}>
                
                {/* Left Column: Interactive Form */}
                <div>
                  <div style={{ marginBottom: "24px", borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0", paddingBottom: "14px" }}>
                    <h2 style={{ fontSize: "22px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>
                      Submit Official Grievance or Indent Inquiry
                    </h2>
                    <p style={{ fontSize: "13px", color: isDarkMode ? "#CBD5E1" : "#64748B", margin: "4px 0 0 0" }}>
                      Official tickets are logged directly into the SwasthSetu RMSCL Administrative Escalation System.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#1E293B", marginBottom: "8px" }}>
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Dr. Rajesh Kumar"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          style={{
                            width: "100%",
                            padding: "11px 14px",
                            borderRadius: "8px",
                            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                            fontSize: "13.5px",
                            color: isDarkMode ? "#FFFFFF" : "#0F172A",
                            outline: "none",
                            boxSizing: "border-box"
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#1E293B", marginBottom: "8px" }}>
                          Official Email ID *
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. rajesh.phc@rajasthan.gov.in"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          style={{
                            width: "100%",
                            padding: "11px 14px",
                            borderRadius: "8px",
                            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                            fontSize: "13.5px",
                            color: isDarkMode ? "#FFFFFF" : "#0F172A",
                            outline: "none",
                            boxSizing: "border-box"
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#1E293B", marginBottom: "8px" }}>
                          Department Category
                        </label>
                        <select
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                          style={{
                            width: "100%",
                            padding: "11px 14px",
                            borderRadius: "8px",
                            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                            fontSize: "13.5px",
                            color: isDarkMode ? "#FFFFFF" : "#0F172A",
                            outline: "none",
                            boxSizing: "border-box"
                          }}
                        >
                          <option value="General Inquiry">General Logistics Inquiry</option>
                          <option value="Cold Chain Alert">Cold-Chain Temperature Alert</option>
                          <option value="Indent Escalation">Indent SLA Delivery Escalation</option>
                          <option value="FEFO Reroute">FEFO Expiry Stock Re-Route</option>
                          <option value="Portal Bug">e-Aushadhi Technical Portal Bug</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#1E293B", marginBottom: "8px" }}>
                          Facility ID / DDW Code (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. PHC-JPR-4029"
                          value={formData.facilityId}
                          onChange={(e) => setFormData({ ...formData, facilityId: e.target.value })}
                          style={{
                            width: "100%",
                            padding: "11px 14px",
                            borderRadius: "8px",
                            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                            fontSize: "13.5px",
                            color: isDarkMode ? "#FFFFFF" : "#0F172A",
                            outline: "none",
                            boxSizing: "border-box"
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#1E293B", marginBottom: "8px" }}>
                        Subject
                      </label>
                      <input
                        type="text"
                        placeholder="Brief subject of query or issue"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "11px 14px",
                          borderRadius: "8px",
                          border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                          backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                          fontSize: "13.5px",
                          color: isDarkMode ? "#FFFFFF" : "#0F172A",
                          outline: "none",
                          boxSizing: "border-box"
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#1E293B", marginBottom: "8px" }}>
                        Detailed Message / Incident Description *
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Describe your query, indent reference number, or technical issue..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          borderRadius: "8px",
                          border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                          backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                          fontSize: "13.5px",
                          color: isDarkMode ? "#FFFFFF" : "#0F172A",
                          outline: "none",
                          boxSizing: "border-box",
                          resize: "vertical"
                        }}
                      />
                    </div>

                    <div style={{ display: "flex", justifyContent: "flex-start", marginTop: "6px" }}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                          backgroundColor: isDarkMode ? "#2563EB" : "#1E293B",
                          color: "#FFFFFF",
                          border: "none",
                          padding: "12px 36px",
                          borderRadius: "8px",
                          fontSize: "14px",
                          fontWeight: "700",
                          cursor: "pointer",
                          boxShadow: isDarkMode ? "0 4px 14px rgba(37, 99, 235, 0.4)" : "0 4px 12px rgba(15, 23, 42, 0.15)",
                          transition: "all 0.2s ease"
                        }}
                      >
                        {isSubmitting ? 'Logging Ticket...' : 'Submit Inquiry / Grievance'}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right Column: Contact Details Card (Fills 100% Right Side Space Elegantly) */}
                <div style={{
                  backgroundColor: isDarkMode ? "#0F172A" : "#F8FAFC",
                  borderRadius: "18px",
                  border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #E2E8F0",
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "28px"
                }}>
                  <div>
                    <h3 style={{ fontSize: "17px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: "0 0 6px 0" }}>
                      Direct Helplines & Location
                    </h3>
                    <p style={{ fontSize: "12px", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0, fontWeight: "500" }}>
                      Central Secretariat & Technical Escalation Desk
                    </p>
                  </div>

                  {/* Location Address */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      backgroundColor: isDarkMode ? "#2563EB" : "#1E293B",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      flexShrink: 0
                    }}>
                      📍
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#94A3B8" : "#64748B", textTransform: "uppercase" }}>Central Secretariat</div>
                      <div style={{ fontSize: "13.5px", color: isDarkMode ? "#CBD5E1" : "#334155", fontWeight: "600", marginTop: "2px", lineHeight: "1.5" }}>
                        AYUSH BHAWAN, B Block, GPO Complex, INA, NEW DELHI - 110023
                      </div>
                    </div>
                  </div>

                  {/* Technical Help */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      backgroundColor: isDarkMode ? "#2563EB" : "#1E293B",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      flexShrink: 0
                    }}>
                      ✉️
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", fontWeight: "800", color: isDarkMode ? "#38BDF8" : "#2563EB", textTransform: "uppercase" }}>For Technical Help</div>
                      <a href="mailto:e-aushadhi@gov.in" style={{ fontSize: "14px", color: isDarkMode ? "#60A5FA" : "#2563EB", fontWeight: "700", textDecoration: "none", display: "block", marginTop: "2px" }}>
                        e-aushadhi@gov.in
                      </a>
                    </div>
                  </div>

                  {/* Toll Free Helpline */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      backgroundColor: isDarkMode ? "rgba(239, 68, 68, 0.2)" : "#FEE2E2",
                      color: "#EF4444",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      flexShrink: 0
                    }}>
                      📞
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", fontWeight: "800", color: "#EF4444", textTransform: "uppercase" }}>24/7 Toll-Free Hotline</div>
                      <div style={{ fontSize: "14px", color: isDarkMode ? "#FFFFFF" : "#0F172A", fontWeight: "900", marginTop: "2px" }}>
                        1800-SWASTH-LOGISTICS
                      </div>
                    </div>
                  </div>

                  {/* Social Media Links */}
                  <div style={{ borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0", paddingTop: "18px" }}>
                    <div style={{ fontSize: "12.5px", fontWeight: "800", color: isDarkMode ? "#F8FAFC" : "#334155", marginBottom: "12px" }}>
                      📢 Connect With Us
                    </div>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "8px",
                          backgroundColor: "#3B5998",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "900",
                          fontSize: "16px",
                          textDecoration: "none"
                        }}
                        title="Facebook"
                      >
                        f
                      </a>

                      <a
                        href="https://x.com"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "8px",
                          backgroundColor: isDarkMode ? "#1E293B" : "#00ACEE",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "900",
                          fontSize: "14px",
                          textDecoration: "none",
                          border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "none"
                        }}
                        title="X (Twitter)"
                      >
                        X
                      </a>

                      <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "8px",
                          backgroundColor: "#CD201F",
                          color: "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "14px",
                          textDecoration: "none"
                        }}
                        title="YouTube"
                      >
                        ▶
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

        </main>
      </div>

      {/* 5. FOOTER */}
      <Footer
        isDarkMode={isDarkMode}
        onBackToHome={onBackToHome}
        onAboutClick={onAboutClick}
        onActsClick={onActsClick}
        onContactClick={() => {}}
        onUserManualClick={onBackToHome}
        triggerToast={triggerToast}
      />
    </div>
  );
}
