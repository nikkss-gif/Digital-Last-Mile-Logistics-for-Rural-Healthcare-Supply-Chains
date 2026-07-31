import React, { useState, useMemo } from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import Footer from './Footer.jsx';
import TopGovHeader from './TopGovHeader.jsx';

export default function ActsAndRulesPage({ isDarkMode = false, onToggleTheme, onBackToHome, onAboutClick, onLoginClick, onContactClick, onNotificationSelect, onUserManualClick, triggerToast }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDocModal, setSelectedDocModal] = useState(null);

  // Official Government Acts & Rules Dataset
  const actsData = useMemo(() => [
    {
      id: 1,
      srNo: 1,
      title: "G.S.R. 557(E)",
      fullTitle: "G.S.R. 557(E) - Amendment to Drugs and Cosmetics Rules for Digital QR Telematics & Batch Verification",
      date: "2026-07-24",
      category: "State Rules (G.S.R.)",
      issuingAuthority: "Ministry of Health & Family Welfare, Govt. of India",
      fileSize: "1.4 MB",
      docRef: "NOTIFICATION NO. GSR-557E/2026",
      summary: "Mandates 2D Barcode / QR Code on top-tier essential drug packages and cold-chain vaccine batches to ensure automated batch tracking across Rajasthan District Warehouses."
    },
    {
      id: 2,
      srNo: 2,
      title: "G.S.R. 669(E)",
      fullTitle: "G.S.R. 669(E) - Medical Devices and Diagnostic Telemetry Regulations",
      date: "2024-10-28",
      category: "State Rules (G.S.R.)",
      issuingAuthority: "Central Drugs Standard Control Organization (CDSCO)",
      fileSize: "2.1 MB",
      docRef: "NOTIFICATION NO. GSR-669E/2024",
      summary: "Establishes regulatory compliance standards for IoT temperature sensor hardware used in cold-chain logistics vans and PHC refrigerator units."
    },
    {
      id: 3,
      srNo: 3,
      title: "THE DRUGS AND COSMETICS ACT, 1940",
      fullTitle: "THE DRUGS AND COSMETICS ACT, 1940 (ACT NO. 23 OF 1940)",
      date: "2022-11-22",
      category: "Central Acts",
      issuingAuthority: "Parliament of India",
      fileSize: "4.8 MB",
      docRef: "ACT NO. 23 OF 1940 (AMENDED 2022)",
      summary: "An Act to regulate the import, manufacture, distribution and sale of drugs and cosmetics across all States and Union Territories."
    },
    {
      id: 4,
      srNo: 4,
      title: "THE DRUGS RULES 1945 dated 01-07-2024",
      fullTitle: "THE DRUGS RULES, 1945 (UPDATED CONSOLIDATED EDITION AS ON 01-07-2024)",
      date: "2024-09-19",
      category: "Central Acts",
      issuingAuthority: "Department of Health & Family Welfare",
      fileSize: "6.2 MB",
      docRef: "D&C RULES 1945/REV-2024",
      summary: "Comprehensive rules governing licensing of drug testing laboratories, Good Manufacturing Practices (GMP), and FEFO distribution compliance."
    },
    {
      id: 5,
      srNo: 5,
      title: "RMSCL PROCUREMENT AND REDISTRIBUTION DIRECTIVE 2025",
      fullTitle: "RMSCL Standard Operating Procedure for FEFO Redistribution & Expiry Management 2025",
      date: "2025-04-12",
      category: "RMSCL Directives",
      issuingAuthority: "Rajasthan Medical Services Corporation Limited",
      fileSize: "1.8 MB",
      docRef: "RMSCL/LOG/2025/104",
      summary: "Guidelines for intra-district stock transfers between District Drug Warehouses (DDW) and Primary Health Centers (PHC) to minimize drug expiration."
    },
    {
      id: 6,
      srNo: 6,
      title: "THE PHARMACY ACT, 1948",
      fullTitle: "THE PHARMACY ACT, 1948 (ACT NO. 8 OF 1948)",
      date: "2021-08-15",
      category: "Central Acts",
      issuingAuthority: "Parliament of India",
      fileSize: "3.2 MB",
      docRef: "ACT NO. 8 OF 1948",
      summary: "An Act to constitute Pharmacy Councils and regulate the profession and practice of pharmacy in government health facilities."
    },
    {
      id: 7,
      srNo: 7,
      title: "NATIONAL FREE DRUG SERVICE INITIATIVE GUIDELINES (NFDSI 2024)",
      fullTitle: "National Free Drug Service Initiative Operational Manual for State Logistics Cells",
      date: "2024-01-10",
      category: "RMSCL Directives",
      issuingAuthority: "National Health Mission (NHM) & Ministry of Health",
      fileSize: "2.9 MB",
      docRef: "NHM/NFDSI/2024/09",
      summary: "Framework for essential drug procurement and zero-cost dispensing to patients across sub-centers, PHCs, and District Hospitals."
    },
    {
      id: 8,
      srNo: 8,
      title: "CDSCO STATE QUALITY CONTROL TESTING MANDATE 2026",
      fullTitle: "Notification for Mandatory Joint Inspection and Lab Testing of High-Risk Biologicals",
      date: "2026-03-05",
      category: "CDSCO Quality Labs",
      issuingAuthority: "Central Drugs Standard Control Organization",
      fileSize: "1.1 MB",
      docRef: "CDSCO/QC/RAJ/2026/02",
      summary: "Mandatory protocol for state drug inspectors to conduct randomized batch sampling and upload test certificates to the SwasthSetu portal."
    }
  ], []);

  // Filtered dataset
  const filteredData = useMemo(() => {
    return actsData.filter(item => {
      const matchesSearch = 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.fullTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.date.includes(searchTerm);
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [actsData, searchTerm, activeCategory]);

  // Paginated dataset
  const totalPages = Math.ceil(filteredData.length / entriesPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * entriesPerPage;
    return filteredData.slice(start, start + entriesPerPage);
  }, [filteredData, currentPage, entriesPerPage]);

  const handleDownload = (doc) => {
    setSelectedDocModal(doc);
    if (triggerToast) {
      triggerToast(`Opening official document: ${doc.title}`, 'info');
    }
  };

  const confirmDownloadFile = () => {
    if (triggerToast && selectedDocModal) {
      triggerToast(`Downloading ${selectedDocModal.title} (PDF)...`, 'success');
    }
    setSelectedDocModal(null);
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

              <button onClick={onAboutClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                About Us
              </button>

              {/* Active Acts & Rules Pill */}
              <span style={{
                fontSize: "16px",
                fontWeight: "700",
                color: "#2563EB",
                backgroundColor: isDarkMode ? "#1E293B" : "#FFFFFF",
                padding: "8px 18px",
                borderRadius: "20px",
                boxShadow: isDarkMode ? "0 2px 8px rgba(0, 0, 0, 0.4)" : "0 2px 6px rgba(15, 23, 42, 0.08)"
              }}>
                Acts & Rules
              </span>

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
                  backgroundColor: "#F1F5F9",
                  color: "#334155",
                  border: "1px solid #CBD5E1",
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
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)"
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
                Acts And Rules
              </h1>
            </div>

            {/* Breadcrumb Navigation */}
            <div style={{ fontSize: "13.5px", fontWeight: "600", color: "#FFFFFF", textShadow: "0 1px 3px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ cursor: "pointer" }} onClick={onBackToHome}>Home</span>
              <span>/</span>
              <span style={{ fontWeight: "700" }}>Acts And Rules</span>
            </div>
          </div>
        </div>

        {/* 3. MAIN TABLE & CONTROLS SECTION */}
        <main style={{ padding: "40px 0 60px 0", backgroundColor: isDarkMode ? "#06152B" : "#F8FAFC" }}>
          <div style={{ maxWidth: "100%", width: "100%", padding: "0 36px" }}>

            {/* Category Filter Tabs */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" }}>
              {['All', 'Central Acts', 'State Rules (G.S.R.)', 'RMSCL Directives', 'CDSCO Quality Labs'].map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setCurrentPage(1);
                    }}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "20px",
                      fontSize: "12.5px",
                      fontWeight: "700",
                      border: isActive ? "1px solid #2563EB" : (isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #E2E8F0"),
                      backgroundColor: isActive ? "#2563EB" : (isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF"),
                      color: isActive ? "#FFFFFF" : (isDarkMode ? "#CBD5E1" : "#475569"),
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      boxShadow: isActive ? "0 2px 8px rgba(37, 99, 235, 0.2)" : "0 1px 2px rgba(0,0,0,0.03)"
                    }}
                  >
                    {cat === 'All' ? '📁 All Regulations' : cat}
                  </button>
                );
              })}
            </div>

            {/* Table Control Bar */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
              fontSize: "13.5px",
              color: isDarkMode ? "#CBD5E1" : "#334155",
              fontWeight: "600"
            }}>
              {/* Left Control: Entries Per Page */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <select
                  value={entriesPerPage}
                  onChange={(e) => {
                    setEntriesPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "4px",
                    border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                    backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                    fontSize: "13px",
                    color: isDarkMode ? "#FFFFFF" : "#0F172A",
                    fontWeight: "600",
                    cursor: "pointer",
                    outline: "none"
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span>Entries Per Page</span>
              </div>

              {/* Right Control: Search Bar */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>Search:</span>
                <input
                  type="text"
                  placeholder="Filter by title or date..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "4px",
                    border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                    backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                    fontSize: "13px",
                    color: isDarkMode ? "#FFFFFF" : "#0F172A",
                    width: "220px",
                    outline: "none"
                  }}
                />
              </div>
            </div>

            {/* Official Acts Table */}
            <div style={{
              backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
              borderRadius: "4px",
              border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #CBD5E1",
              overflow: "hidden",
              boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
              marginBottom: "20px"
            }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{
                    backgroundColor: isDarkMode ? "#0F172A" : "#4C5677",
                    color: "#FFFFFF",
                    fontSize: "13px",
                    fontWeight: "800",
                    letterSpacing: "0.2px"
                  }}>
                    <th style={{ padding: "14px 16px", width: "90px", textAlign: "center", borderRight: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #636F97" }}>Sr. No</th>
                    <th style={{ padding: "14px 20px", borderRight: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #636F97" }}>Title</th>
                    <th style={{ padding: "14px 20px", width: "160px", textAlign: "center", borderRight: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #636F97" }}>Date</th>
                    <th style={{ padding: "14px 20px", width: "240px", textAlign: "center" }}>Document</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.length > 0 ? (
                    paginatedData.map((item, idx) => (
                      <tr
                        key={item.id}
                        style={{
                          backgroundColor: idx % 2 === 0 ? (isDarkMode ? "#0B192C" : "#FFFFFF") : (isDarkMode ? "#06152B" : "#F8FAFC"),
                          borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0"
                        }}
                      >
                        {/* Sr. No */}
                        <td style={{
                          padding: "16px",
                          textAlign: "center",
                          fontWeight: "700",
                          color: isDarkMode ? "#38BDF8" : "#2563EB",
                          fontSize: "14px",
                          borderRight: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0"
                        }}>
                          {item.srNo}
                        </td>

                        {/* Title */}
                        <td style={{
                          padding: "16px 20px",
                          color: isDarkMode ? "#F1F5F9" : "#1E293B",
                          fontSize: "13.5px",
                          fontWeight: "700",
                          borderRight: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0"
                        }}>
                          <div>{item.title}</div>
                          <div style={{ fontSize: "11.5px", color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "500", marginTop: "4px" }}>
                            {item.docRef} • {item.issuingAuthority}
                          </div>
                        </td>

                        {/* Date */}
                        <td style={{
                          padding: "16px 20px",
                          textAlign: "center",
                          color: isDarkMode ? "#CBD5E1" : "#475569",
                          fontSize: "13px",
                          fontWeight: "600",
                          borderRight: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
                          fontFamily: "monospace"
                        }}>
                          {item.date}
                        </td>

                        {/* Document Action Button (Red Pill matching screenshot) */}
                        <td style={{ padding: "16px 20px", textAlign: "center" }}>
                          <button
                            onClick={() => handleDownload(item)}
                            style={{
                              backgroundColor: "#DC2626",
                              color: "#FFFFFF",
                              border: "none",
                              padding: "8px 20px",
                              borderRadius: "4px",
                              fontSize: "12.5px",
                              fontWeight: "700",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              boxShadow: "0 2px 4px rgba(220, 38, 38, 0.2)",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#B91C1C";
                              e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "#DC2626";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                          >
                            Download Document
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ padding: "36px", textAlign: "center", color: "#64748B", fontSize: "14px" }}>
                        No acts or rules found matching "<strong>{searchTerm}</strong>".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Table Footer & Pagination Bar (Exact Match with Screenshot) */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "13px",
              color: "#64748B",
              fontWeight: "600"
            }}>
              {/* Left Counter Info */}
              <div>
                Showing {filteredData.length > 0 ? (currentPage - 1) * entriesPerPage + 1 : 0} to {Math.min(currentPage * entriesPerPage, filteredData.length)} of {filteredData.length} entries
              </div>

              {/* Right Pagination Buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    color: currentPage === 1 ? "#94A3B8" : "#2563EB",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: "800"
                  }}
                  title="First Page"
                >
                  ««
                </button>

                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    color: currentPage === 1 ? "#94A3B8" : "#2563EB",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: "800"
                  }}
                  title="Previous Page"
                >
                  «
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                  const isCurrent = pageNum === currentPage;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        border: isCurrent ? "1px solid #1E3A8A" : "1px solid #CBD5E1",
                        backgroundColor: isCurrent ? "#1E3A8A" : "#FFFFFF",
                        color: isCurrent ? "#FFFFFF" : "#334155",
                        cursor: "pointer",
                        fontSize: "12px",
                        fontWeight: "800",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    color: currentPage === totalPages ? "#94A3B8" : "#2563EB",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: "800"
                  }}
                  title="Next Page"
                >
                  »
                </button>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(totalPages)}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    color: currentPage === totalPages ? "#94A3B8" : "#2563EB",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: "800"
                  }}
                  title="Last Page"
                >
                  »»
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* 4. OFFICIAL DOCUMENT DOWNLOAD PREVIEW MODAL */}
      {selectedDocModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(15, 23, 42, 0.65)",
          backdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2000,
          padding: "20px"
        }}>
          <div style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            maxWidth: "600px",
            width: "100%",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            overflow: "hidden",
            border: "1px solid #E2E8F0"
          }}>
            {/* Modal Header */}
            <div style={{
              backgroundColor: "#06152B",
              color: "#FFFFFF",
              padding: "20px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <BrandLogo width={32} height={32} />
                <div>
                  <div style={{ fontSize: "16px", fontWeight: "800" }}>Government Document Repository</div>
                  <div style={{ fontSize: "11px", color: "#38BDF8" }}>Official Statutory Gazette Download</div>
                </div>
              </div>
              <button
                onClick={() => setSelectedDocModal(null)}
                style={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  border: "none",
                  color: "#FFFFFF",
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "24px", fontSize: "14px", color: "#334155" }}>
              <div style={{ backgroundColor: "#F1F5F9", padding: "16px", borderRadius: "10px", borderLeft: "4px solid #DC2626", marginBottom: "20px" }}>
                <div style={{ fontSize: "11px", fontWeight: "800", color: "#DC2626", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {selectedDocModal.docRef}
                </div>
                <div style={{ fontSize: "17px", fontWeight: "900", color: "#0F172A", marginTop: "4px" }}>
                  {selectedDocModal.title}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px", fontSize: "13px" }}>
                <div>
                  <span style={{ color: "#64748B" }}>Date of Gazette:</span><br />
                  <strong style={{ color: "#0F172A" }}>{selectedDocModal.date}</strong>
                </div>
                <div>
                  <span style={{ color: "#64748B" }}>File Size:</span><br />
                  <strong style={{ color: "#0F172A" }}>{selectedDocModal.fileSize} (PDF)</strong>
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <span style={{ color: "#64748B" }}>Issuing Authority:</span><br />
                  <strong style={{ color: "#0F172A" }}>{selectedDocModal.issuingAuthority}</strong>
                </div>
              </div>

              <div style={{ fontSize: "13px", color: "#475569", lineHeight: "1.6", backgroundColor: "#F8FAFC", padding: "14px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                <strong style={{ color: "#1E293B" }}>Regulatory Summary:</strong><br />
                {selectedDocModal.summary}
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{
              backgroundColor: "#F8FAFC",
              padding: "16px 24px",
              borderTop: "1px solid #E2E8F0",
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px"
            }}>
              <button
                onClick={() => setSelectedDocModal(null)}
                style={{
                  padding: "9px 18px",
                  borderRadius: "8px",
                  border: "1px solid #CBD5E1",
                  backgroundColor: "#FFFFFF",
                  color: "#475569",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer"
                }}
              >
                Close
              </button>
              <button
                onClick={confirmDownloadFile}
                style={{
                  padding: "9px 22px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#DC2626",
                  color: "#FFFFFF",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(220, 38, 38, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                ⬇️ Confirm Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. FOOTER */}
      <Footer
        isDarkMode={isDarkMode}
        onBackToHome={onBackToHome}
        onAboutClick={onAboutClick}
        onActsClick={() => {}}
        onContactClick={onContactClick}
        onUserManualClick={onBackToHome}
        triggerToast={triggerToast}
      />

    </div>
  );
}
