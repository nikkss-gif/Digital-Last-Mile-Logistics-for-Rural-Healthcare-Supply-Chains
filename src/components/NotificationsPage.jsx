import React, { useState, useMemo } from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import Footer from './Footer.jsx';
import TopGovHeader from './TopGovHeader.jsx';

export default function NotificationsPage({
  isDarkMode = false,
  onToggleTheme,
  initialTab = 'Gazette Notifications',
  onBackToHome,
  onAboutClick,
  onActsClick,
  onContactClick,
  onUserManualClick,
  onLoginClick,
  triggerToast
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDocModal, setSelectedDocModal] = useState(null);

  // Tab Dataset matching user's exact uploaded screenshots
  const guidelinesData = useMemo(() => [
    {
      id: 1,
      srNo: 1,
      title: "Guidelines for the e-Aushadhi Portal for Ayurveda, Siddha, Sowa-Rigpa and Unani Systems (Licenses under Form 25D/25E)",
      date: "2026-06-01",
      docRef: "SOP-EAUSHADHI-2026",
      issuingAuthority: "Ministry of Ayush & Govt. of Rajasthan",
      fileSize: "1.8 MB"
    }
  ], []);

  const annexureData = useMemo(() => [
    { id: 1, srNo: 1, title: "ANNEXURE 2 (MF&MP SOP)", date: "2026-05-15", docRef: "ANNEXURE-2-SOP", fileSize: "450 KB" },
    { id: 2, srNo: 2, title: "ANNEXURE 3 (QCS)", date: "2026-05-10", docRef: "ANNEXURE-3-QCS", fileSize: "320 KB" },
    { id: 3, srNo: 3, title: "ANNEXURE 4 (PE)", date: "2026-04-22", docRef: "ANNEXURE-4-PE", fileSize: "510 KB" },
    { id: 4, srNo: 4, title: "ANNEXURE 5 (SL)", date: "2026-04-12", docRef: "ANNEXURE-5-SL", fileSize: "290 KB" },
    { id: 5, srNo: 5, title: "ANNEXURE B", date: "2026-03-30", docRef: "ANNEXURE-B-SPEC", fileSize: "640 KB" },
    { id: 6, srNo: 6, title: "ANNEXURE C", date: "2026-03-18", docRef: "ANNEXURE-C-FORM", fileSize: "820 KB" },
    { id: 7, srNo: 7, title: "ANNEXURE D", date: "2026-02-24", docRef: "ANNEXURE-D-REPORT", fileSize: "410 KB" }
  ], []);

  // Compute active dataset based on tab selection
  const currentDataset = useMemo(() => {
    if (activeTab === 'Guidelines') {
      return guidelinesData;
    } else if (activeTab === 'ANNEXURE' || activeTab === 'ANNEXURE Section') {
      return annexureData;
    }
    return [];
  }, [activeTab, guidelinesData, annexureData]);

  // Search filter
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return currentDataset;
    return currentDataset.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.date && item.date.includes(searchTerm))
    );
  }, [currentDataset, searchTerm]);

  // Pagination
  const totalPages = Math.max(Math.ceil(filteredData.length / entriesPerPage), 1);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * entriesPerPage;
    return filteredData.slice(start, start + entriesPerPage);
  }, [filteredData, currentPage, entriesPerPage]);

  const handleDownload = (doc) => {
    setSelectedDocModal(doc);
    if (triggerToast) {
      triggerToast(`Opening document: ${doc.title}`, 'info');
    }
  };

  const confirmDownloadFile = () => {
    if (triggerToast && selectedDocModal) {
      triggerToast(`Downloading ${selectedDocModal.title}...`, 'success');
    }
    setSelectedDocModal(null);
  };

  // Header Title Formatting
  const displayBannerTitle = activeTab === 'ANNEXURE' ? 'ANNEXURE Section' : activeTab;

  return (
    <div id="main-content" style={{
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      color: isDarkMode ? "#F8FAFC" : "#1E293B",
      backgroundColor: isDarkMode ? "#06152B" : "#F1F5F9",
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
          onUserManualClick={onUserManualClick}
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

              <NotificationDropdown onSelectCategory={(cat) => { setActiveTab(cat); setCurrentPage(1); }} isDarkMode={isDarkMode} />

              <button onClick={onContactClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Contact Us
              </button>

              <button onClick={onUserManualClick} style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>
                Help
              </button>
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

        {/* 2. HERBAL / AYURVEDIC BANNER MATCHING USER SCREENSHOTS EXACTLY */}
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
          {/* Top Wavy Green/Yellow Ribbon Accent */}
          <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "24px", pointerEvents: "none" }} viewBox="0 0 1440 24" preserveAspectRatio="none">
            <path d="M0 0C360 20 720 0 1080 18C1260 24 1380 8 1440 0V24H0V0Z" fill="#15803D" opacity="0.95" />
            <path d="M0 0C480 14 960 4 1440 12V24H0V0Z" fill="#D97706" opacity="0.8" />
          </svg>

          {/* Bottom Wavy Green/Yellow Ribbon Accent */}
          <svg style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "24px", pointerEvents: "none" }} viewBox="0 0 1440 24" preserveAspectRatio="none">
            <path d="M0 24C360 4 720 24 1080 6C1260 0 1380 16 1440 24V0H0V24Z" fill="#15803D" opacity="0.95" />
            <path d="M0 24C480 10 960 20 1440 12V0H0V24Z" fill="#D97706" opacity="0.8" />
          </svg>

          <div style={{ maxWidth: "100%", width: "100%", padding: "0 48px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
            {/* Title with Left White Vertical Line Accent | */}
            <div style={{ borderLeft: "3px solid #FFFFFF", paddingLeft: "14px", display: "flex", alignItems: "center" }}>
              <h1 style={{ fontSize: "28px", fontWeight: "900", color: "#FFFFFF", margin: 0, letterSpacing: "-0.3px", textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>
                {displayBannerTitle}
              </h1>
            </div>

            {/* Breadcrumb Navigation on Right */}
            <div style={{ fontSize: "13.5px", fontWeight: "600", color: "#FFFFFF", textShadow: "0 1px 3px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ cursor: "pointer" }} onClick={onBackToHome}>Home</span>
              <span>/</span>
              <span style={{ fontWeight: "700" }}>{displayBannerTitle}</span>
            </div>
          </div>
        </div>

        {/* 3. MAIN TABULAR SECTION MATCHING USER SCREENSHOTS */}
        <main style={{ padding: "30px 48px 60px 48px" }}>
          
          {/* If ANNEXURE tab, render outer card header wrapper matching image 5 */}
          {(activeTab === 'ANNEXURE' || activeTab === 'ANNEXURE Section') && (
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "20px", fontWeight: "800", color: "#1E293B", marginBottom: "6px" }}>
                ANNEXURE Section
              </div>
              <div style={{ width: "50px", height: "3px", backgroundColor: "#2563EB", borderRadius: "2px" }} />
            </div>
          )}

          {/* Table Container Box */}
          <div style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "4px",
            border: "1px solid #CBD5E1",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
            overflow: "hidden",
            padding: "20px"
          }}>
            
            {/* Sub-header text if ANNEXURE tab (matching Image 5) */}
            {(activeTab === 'ANNEXURE' || activeTab === 'ANNEXURE Section') && (
              <div style={{ fontSize: "14px", fontWeight: "800", color: "#1E293B", marginBottom: "16px" }}>
                ANNEXURE Section
              </div>
            )}

            {/* Table Top Controls (Entries Per Page + Search Bar) */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
              fontSize: "13px",
              color: "#334155",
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
                    padding: "5px 10px",
                    borderRadius: "4px",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    fontSize: "13px",
                    color: "#0F172A",
                    fontWeight: "600",
                    cursor: "pointer",
                    outline: "none"
                  }}
                >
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
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "4px",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    fontSize: "13px",
                    color: "#0F172A",
                    width: "200px",
                    outline: "none"
                  }}
                />
              </div>
            </div>

            {/* Data Table */}
            <div style={{ border: "1px solid #CBD5E1", borderRadius: "2px", overflow: "hidden", marginBottom: "16px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{
                    backgroundColor: "#4C5677",
                    color: "#FFFFFF",
                    fontSize: "13px",
                    fontWeight: "800"
                  }}>
                    <th style={{ padding: "12px 16px", width: "80px", textAlign: "center", borderRight: "1px solid #636F97" }}>
                      {activeTab === 'ANNEXURE' ? 'Sr. No.' : 'Sr. No'}
                    </th>
                    <th style={{ padding: "12px 20px", borderRight: "1px solid #636F97" }}>Title</th>
                    {activeTab !== 'ANNEXURE' && (
                      <th style={{ padding: "12px 20px", width: "160px", textAlign: "center", borderRight: "1px solid #636F97" }}>Date</th>
                    )}
                    <th style={{ padding: "12px 20px", width: activeTab === 'ANNEXURE' ? "180px" : "240px", textAlign: "center" }}>
                      {activeTab === 'ANNEXURE' ? 'Download' : 'Document'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.length > 0 ? (
                    paginatedData.map((item, idx) => (
                      <tr
                        key={item.id}
                        style={{
                          backgroundColor: idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
                          borderBottom: "1px solid #E2E8F0"
                        }}
                      >
                        {/* Sr. No */}
                        <td style={{
                          padding: "14px",
                          textAlign: "center",
                          fontWeight: "600",
                          color: "#334155",
                          fontSize: "13.5px",
                          borderRight: "1px solid #E2E8F0"
                        }}>
                          {item.srNo}
                        </td>

                        {/* Title */}
                        <td style={{
                          padding: "14px 20px",
                          color: "#1E293B",
                          fontSize: "13.5px",
                          fontWeight: "600",
                          borderRight: "1px solid #E2E8F0"
                        }}>
                          {item.title}
                        </td>

                        {/* Date (for non-ANNEXURE tabs) */}
                        {activeTab !== 'ANNEXURE' && (
                          <td style={{
                            padding: "14px 20px",
                            textAlign: "center",
                            color: "#475569",
                            fontSize: "13px",
                            fontWeight: "500",
                            borderRight: "1px solid #E2E8F0"
                          }}>
                            {item.date}
                          </td>
                        )}

                        {/* Action Column */}
                        <td style={{ padding: "12px 20px", textAlign: "center" }}>
                          {activeTab === 'ANNEXURE' ? (
                            /* Word Icon Action matching Image 5 */
                            <button
                              onClick={() => handleDownload(item)}
                              style={{
                                backgroundColor: "transparent",
                                border: "none",
                                cursor: "pointer",
                                padding: "4px",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center"
                              }}
                              title="Download Word Document"
                            >
                              <div style={{
                                width: "26px",
                                height: "30px",
                                backgroundColor: "#2563EB",
                                color: "#FFFFFF",
                                borderRadius: "3px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "900",
                                fontSize: "15px",
                                boxShadow: "0 2px 4px rgba(37,99,235,0.3)"
                              }}>
                                W
                              </div>
                            </button>
                          ) : (
                            /* Red Download Document Button matching Image 4 */
                            <button
                              onClick={() => handleDownload(item)}
                              style={{
                                backgroundColor: "#DC2626",
                                color: "#FFFFFF",
                                border: "none",
                                padding: "7px 18px",
                                borderRadius: "4px",
                                fontSize: "12.5px",
                                fontWeight: "700",
                                cursor: "pointer",
                                boxShadow: "0 2px 4px rgba(220, 38, 38, 0.25)",
                                transition: "all 0.15s ease"
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#B91C1C"}
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#DC2626"}
                            >
                              Download Document
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    /* Empty Table State matching Images 1, 2, 3 */
                    <tr>
                      <td colSpan={4} style={{ padding: "20px", textAlign: "center", color: "#475569", fontSize: "13.5px", fontWeight: "500" }}>
                        No data available in table
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Table Footer Controls (Showing Entries Count + Circular Pagination Buttons matching screenshots) */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "12.5px",
              color: "#64748B",
              fontWeight: "600"
            }}>
              <div>
                Showing {filteredData.length > 0 ? (currentPage - 1) * entriesPerPage + 1 : 0} to {Math.min(currentPage * entriesPerPage, filteredData.length)} of {filteredData.length} entries
              </div>

              {/* Circular Pagination Buttons matching Images 1-5 */}
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(1)}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid #94A3B8",
                    backgroundColor: "#FFFFFF",
                    color: "#334155",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    opacity: currentPage === 1 ? 0.5 : 1
                  }}
                  title="First Page"
                >
                  «
                </button>
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid #94A3B8",
                    backgroundColor: "#FFFFFF",
                    color: "#334155",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    opacity: currentPage === 1 ? 0.5 : 1
                  }}
                  title="Previous Page"
                >
                  ‹
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                  const isCurrent = pageNum === currentPage;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        border: isCurrent ? "1px solid #1E3A8A" : "1px solid #94A3B8",
                        backgroundColor: isCurrent ? "#1E3A8A" : "#FFFFFF",
                        color: isCurrent ? "#FFFFFF" : "#334155",
                        cursor: "pointer",
                        fontSize: "11px",
                        fontWeight: "700",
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
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid #94A3B8",
                    backgroundColor: "#FFFFFF",
                    color: "#334155",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    opacity: currentPage === totalPages ? 0.5 : 1
                  }}
                  title="Next Page"
                >
                  ›
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(totalPages)}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid #94A3B8",
                    backgroundColor: "#FFFFFF",
                    color: "#334155",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    opacity: currentPage === totalPages ? 0.5 : 1
                  }}
                  title="Last Page"
                >
                  »
                </button>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* 4. DOCUMENT DOWNLOAD MODAL */}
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
            borderRadius: "12px",
            maxWidth: "540px",
            width: "100%",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
            overflow: "hidden",
            border: "1px solid #E2E8F0"
          }}>
            <div style={{
              backgroundColor: "#06152B",
              color: "#FFFFFF",
              padding: "18px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <BrandLogo width={30} height={30} />
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "800" }}>Government Document Repository</div>
                  <div style={{ fontSize: "11px", color: "#38BDF8" }}>Official Document Download</div>
                </div>
              </div>
              <button
                onClick={() => setSelectedDocModal(null)}
                style={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  border: "none",
                  color: "#FFFFFF",
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ padding: "24px", fontSize: "14px", color: "#334155" }}>
              <div style={{ backgroundColor: "#F1F5F9", padding: "16px", borderRadius: "8px", borderLeft: "4px solid #2563EB", marginBottom: "20px" }}>
                <div style={{ fontSize: "11px", fontWeight: "800", color: "#2563EB", textTransform: "uppercase" }}>
                  {selectedDocModal.docRef}
                </div>
                <div style={{ fontSize: "16px", fontWeight: "800", color: "#0F172A", marginTop: "4px" }}>
                  {selectedDocModal.title}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px", fontSize: "13px" }}>
                <div>
                  <span style={{ color: "#64748B" }}>Date:</span><br />
                  <strong style={{ color: "#0F172A" }}>{selectedDocModal.date}</strong>
                </div>
                <div>
                  <span style={{ color: "#64748B" }}>Size:</span><br />
                  <strong style={{ color: "#0F172A" }}>{selectedDocModal.fileSize}</strong>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <button
                  onClick={() => setSelectedDocModal(null)}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "6px",
                    border: "1px solid #CBD5E1",
                    backgroundColor: "#FFFFFF",
                    color: "#475569",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  Close
                </button>
                <button
                  onClick={confirmDownloadFile}
                  style={{
                    padding: "8px 22px",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: "#2563EB",
                    color: "#FFFFFF",
                    fontWeight: "700",
                    cursor: "pointer",
                    boxShadow: "0 2px 6px rgba(37, 99, 235, 0.3)"
                  }}
                >
                  Download File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. FOOTER */}
      <Footer
        isDarkMode={isDarkMode}
        onBackToHome={onBackToHome}
        onAboutClick={onAboutClick}
        onActsClick={onActsClick}
        onContactClick={onContactClick}
        onUserManualClick={onBackToHome}
        triggerToast={triggerToast}
      />
    </div>
  );
}
