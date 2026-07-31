import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import Icon from './components/Icon.jsx';
import BrandLogo from './components/BrandLogo.jsx';

// Lazy loaded views for optimal chunking and fast initial load
const LandingPage = lazy(() => import('./components/LandingPage.jsx'));
const AboutUsPage = lazy(() => import('./components/AboutUsPage.jsx'));
const ActsAndRulesPage = lazy(() => import('./components/ActsAndRulesPage.jsx'));
const NotificationsPage = lazy(() => import('./components/NotificationsPage.jsx'));
const ContactUsPage = lazy(() => import('./components/ContactUsPage.jsx'));
const UserManualPage = lazy(() => import('./components/UserManualPage.jsx'));
const LoginPage = lazy(() => import('./components/LoginPage.jsx'));
const DashboardOverview = lazy(() => import('./components/DashboardOverview.jsx'));
const MedicineStock = lazy(() => import('./components/MedicineStock.jsx'));
const IndentManagement = lazy(() => import('./components/IndentManagement.jsx'));
const OrderTracking = lazy(() => import('./components/OrderTracking.jsx'));
const DeliveryManagement = lazy(() => import('./components/DeliveryManagement.jsx'));
const AIDemandPrediction = lazy(() => import('./components/AIDemandPrediction.jsx'));
const ExpiryManagement = lazy(() => import('./components/ExpiryManagement.jsx'));
const Reports = lazy(() => import('./components/Reports.jsx'));
const Profile = lazy(() => import('./components/Profile.jsx'));
const Settings = lazy(() => import('./components/Settings.jsx'));

// Lazy loaded Modals
const CreateIndentModal = lazy(() => import('./components/CreateIndentModal.jsx'));
const ViewDetailsModal = lazy(() => import('./components/ViewDetailsModal.jsx'));
const VerifyReceiptModal = lazy(() => import('./components/VerifyReceiptModal.jsx'));
const NotificationsModal = lazy(() => import('./components/NotificationsModal.jsx'));

// Lazy loaded Admin Modules
const UserManagement = lazy(() => import('./components/UserManagement.jsx'));
const WarehouseManagement = lazy(() => import('./components/WarehouseManagement.jsx'));
const PHCsCHCsManagement = lazy(() => import('./components/PHCsCHCsManagement.jsx'));
const MedicineMaster = lazy(() => import('./components/MedicineMaster.jsx'));
const InventoryMonitoring = lazy(() => import('./components/InventoryMonitoring.jsx'));
const OrderDeliveryMonitoring = lazy(() => import('./components/OrderDeliveryMonitoring.jsx'));
const AIRouteMonitoring = lazy(() => import('./components/AIRouteMonitoring.jsx'));
const AnalyticsDashboard = lazy(() => import('./components/AnalyticsDashboard.jsx'));
const AnalyticsAndReportsHub = lazy(() => import('./components/AnalyticsAndReportsHub.jsx'));

import {
  INITIAL_MEDICINES,
  INITIAL_INDENTS,
  USER_ROLES,
  FLEET_VEHICLES,
  STOCK_HISTORY_LOGS,
  NOTIFICATIONS_DATA,
  formatDateToString
} from './data/mockData.js';

// Premium Skeleton Fallback Loader
const ViewLoader = () => (
  <div style={{
    padding: '36px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    animation: 'pulse 1.5s infinite ease-in-out'
  }}>
    <div style={{ height: '70px', backgroundColor: '#f1f5f9', borderRadius: '16px' }} />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
      <div style={{ height: '100px', backgroundColor: '#f1f5f9', borderRadius: '12px' }} />
      <div style={{ height: '100px', backgroundColor: '#f1f5f9', borderRadius: '12px' }} />
      <div style={{ height: '100px', backgroundColor: '#f1f5f9', borderRadius: '12px' }} />
      <div style={{ height: '100px', backgroundColor: '#f1f5f9', borderRadius: '12px' }} />
    </div>
    <div style={{ height: '320px', backgroundColor: '#f1f5f9', borderRadius: '16px' }} />
  </div>
);

export default function App() {
  // Screen and View routing
  const [screen, setScreen] = useState("landing"); // "landing", "about", "acts", "notifications", "login", or "dashboard"
  const [notificationCategory, setNotificationCategory] = useState("Gazette Notifications");
  const [activeView, setActiveView] = useState("dashboard"); // "dashboard", "users", "warehouses", "medicine-master", etc.
  const [currentTab, setCurrentTab] = useState("all");

  // User Role & Facility Context (Default to Operational Admin: RMSCL Admin)
  const [activeRole, setActiveRole] = useState(USER_ROLES[0]); // Default RMSCL Admin

  const [selectedPHC, setSelectedPHC] = useState({ code: "PHC-KALYANPUR-32", name: "PHC Kalyanpur" });
  
  // Data States
  const [indents, setIndents] = useState(INITIAL_INDENTS);
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [fleet, setFleet] = useState(FLEET_VEHICLES);
  const [stockHistory, setStockHistory] = useState(STOCK_HISTORY_LOGS);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_DATA);
  const [selectedIndentForTracking, setSelectedIndentForTracking] = useState(null);

  const [preSelectedMedicine, setPreSelectedMedicine] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Expiry watch state
  const [expiries] = useState([
    { id: "E01", name: "Azithromycin 500mg", batchNo: "AZ-893", qty: 40, expDate: "2026-08-10", daysLeft: 12, status: "Critical FEFO" },
    { id: "E02", name: "Ibuprofen 400mg", batchNo: "IB-382", qty: 10, expDate: "2026-08-18", daysLeft: 18, status: "FEFO Alert" },
    { id: "E03", name: "Amoxicillin 250mg", batchNo: "AM-102", qty: 35, expDate: "2026-08-25", daysLeft: 25, status: "FEFO Alert" },
    { id: "E04", name: "ORS Powder", batchNo: "ORS-721", qty: 150, expDate: "2026-08-29", daysLeft: 29, status: "FEFO Alert" }
  ]);

  // UI state toggles
  const [isSidebarActive, setIsSidebarActive] = useState(true);
  const [phcDropdownOpen, setPhcDropdownOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("swasthsetu_dark_mode");
    if (saved !== null) return saved === "true";
    const landingSaved = localStorage.getItem("swasthsetu_landing_dark");
    if (landingSaved !== null) return landingSaved !== "false";
    return true; // Default to Dark Mode
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("swasthsetu_dark_mode", "true");
      localStorage.setItem("swasthsetu_landing_dark", "true");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("swasthsetu_dark_mode", "false");
      localStorage.setItem("swasthsetu_landing_dark", "false");
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  // Modal overlays state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [activeDetailId, setActiveDetailId] = useState(null);
  const [verifyReceiptItem, setVerifyReceiptItem] = useState(null);

  // Toast dismiss handler
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Memoized Toast notifier helper
  const triggerToast = useCallback((title, message, type = "success") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type, active: false }]);

    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, active: true } : t)));
    }, 50);

    // Fast auto-dismiss (1.8 seconds)
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, active: false } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 250);
    }, 1800);
  }, []);

  // Close dropdowns on outer window click
  useEffect(() => {
    const closeAll = () => {
      setPhcDropdownOpen(false);
      setProfileDropdownOpen(false);
    };
    window.addEventListener("click", closeAll);
    return () => window.removeEventListener("click", closeAll);
  }, []);

  // Compute counters
  const counters = useMemo(() => {
    return {
      total: indents.length,
      pending: indents.filter(i => i.status === "Pending").length,
      approved: indents.filter(i => i.status === "Approved").length,
      rejected: indents.filter(i => i.status === "Rejected").length,
      dispatched: indents.filter(i => i.status === "Dispatched" || i.status === "In Transit").length,
      received: indents.filter(i => i.status === "Delivered").length
    };
  }, [indents]);

  // Detailed Modal Item
  const activeDetailItem = useMemo(() => {
    return indents.find(i => i.id === activeDetailId) || null;
  }, [indents, activeDetailId]);

  // Auth Handlers
  const handleLoginSubmit = useCallback((role, username) => {
    setActiveRole(role);
    setSelectedPHC({ code: `${role.id.toUpperCase()}-01`, name: role.facility });
    triggerToast("Authorization Successful", `Logged in as ${role.name} (${role.facility}).`, "success");
    setScreen("dashboard");
    setActiveView("dashboard");
  }, [triggerToast]);

  const handleLogout = useCallback(() => {
    setScreen("landing");
    triggerToast("Signed Out", "Logged out of SwasthSetu Healthcare Staff Portal.", "info");
  }, [triggerToast]);

  const getViewTitle = useCallback((view) => {
    const titles = {
      dashboard: "Dashboard",
      users: "User Management",
      warehouses: "Warehouse Management",
      "phcs-chcs": "PHCs & CHCs Management Hub",
      "medicine-master": "Medicine Master",
      "inventory-monitoring": "Inventory Monitoring",
      "order-delivery": "Order & Delivery",
      "ai-routes": "AI Route Monitoring",
      "analytics-reports": "Analytics & Reports",
      analytics: "Analytics & Reports",
      reports: "Analytics & Reports",
      stock: "Medicine Stock",
      indents: "Indent Requisitions",
      tracking: "Order Tracking",
      delivery: "Delivery Management",
      "ai-prediction": "AI Demand Prediction",
      expiry: "Expiry & FEFO",
      profile: "Admin Profile",
      settings: "System Settings"
    };
    return titles[view] || (view ? view.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : "Dashboard");
  }, []);

  const handleNavViewClick = useCallback((viewName) => {
    setActiveView(viewName);
    if (window.innerWidth <= 1024) {
      setIsSidebarActive(false);
    }
  }, []);

  // Action Handlers
  const handleCreateRequisition = useCallback((newRequisition) => {
    setIndents(prev => [newRequisition, ...prev]);
    setCreateModalOpen(false);
    setPreSelectedMedicine(null);
    triggerToast("Requisition Submitted", `Indent ${newRequisition.id} raised successfully with SwasthSetu AI tracking.`, "success");
  }, [triggerToast]);

  const handleCancelIndent = useCallback((id) => {
    if (confirm(`Are you sure you want to cancel Indent ${id}?`)) {
      setIndents(prev => prev.filter(ind => ind.id !== id));
      setDetailModalOpen(false);
      triggerToast("Indent Cancelled", `Indent ${id} has been removed.`, "info");
    }
  }, [triggerToast]);

  const handleConfirmShipmentReceipt = useCallback((shipmentId, checkedMeds) => {
    setIndents(prev => prev.map(ind => {
      if (ind.id === shipmentId || ind.orderNo === shipmentId) {
        return {
          ...ind,
          status: "Delivered",
          trackingStep: 6,
          trackingTimeline: [
            ...ind.trackingTimeline,
            { title: "Delivered & Verified", desc: "Arrival scanned and physical stock verified by Pharmacist.", time: new Date().toLocaleTimeString('en-GB'), done: true }
          ]
        };
      }
      return ind;
    }));

    setVerifyReceiptItem(null);
    triggerToast("Proof of Delivery Verified", `Shipment ${shipmentId} verified and stocks added to active ledger.`, "success");
  }, [triggerToast]);

  const triggerCreateWithMed = useCallback((medId) => {
    setPreSelectedMedicine(medId);
    setCreateModalOpen(true);
  }, []);

  const unreadNotifCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  return (
    <React.Fragment>
      {/* Toast Alert Banner Stack */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast ${toast.type} ${toast.active ? "active" : ""}`}
            onClick={() => removeToast(toast.id)}
            style={{ cursor: "pointer", position: "relative" }}
            title="Click to dismiss"
          >
            <div className="toast-icon">
              <Icon name={toast.type === "success" ? "check-circle-2" : (toast.type === "info" ? "info" : (toast.type === "warning" ? "alert-triangle" : "x-circle"))} />
            </div>
            <div className="toast-content" style={{ flexGrow: 1, paddingRight: "12px" }}>
              <h4>{toast.title}</h4>
              <p>{toast.message}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeToast(toast.id);
              }}
              style={{
                background: "none",
                border: "none",
                color: "#94A3B8",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer",
                padding: "2px 6px",
                lineHeight: 1
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Suspense Protected Screen Router */}
      <Suspense fallback={<ViewLoader />}>
        {screen === "landing" ? (
          <LandingPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} onLoginClick={() => setScreen("login")} onAboutClick={() => setScreen("about")} onActsClick={() => setScreen("acts")} onContactClick={() => setScreen("contact")} onUserManualClick={() => setScreen("user-manual")} onNotificationSelect={(cat) => { setNotificationCategory(cat); setScreen("notifications"); }} triggerToast={triggerToast} />
        ) : screen === "about" ? (
          <AboutUsPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} onBackToHome={() => setScreen("landing")} onLoginClick={() => setScreen("login")} onActsClick={() => setScreen("acts")} onContactClick={() => setScreen("contact")} onUserManualClick={() => setScreen("user-manual")} onNotificationSelect={(cat) => { setNotificationCategory(cat); setScreen("notifications"); }} triggerToast={triggerToast} />
        ) : screen === "acts" ? (
          <ActsAndRulesPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} onBackToHome={() => setScreen("landing")} onAboutClick={() => setScreen("about")} onLoginClick={() => setScreen("login")} onContactClick={() => setScreen("contact")} onUserManualClick={() => setScreen("user-manual")} onNotificationSelect={(cat) => { setNotificationCategory(cat); setScreen("notifications"); }} triggerToast={triggerToast} />
        ) : screen === "notifications" ? (
          <NotificationsPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} initialTab={notificationCategory} onBackToHome={() => setScreen("landing")} onAboutClick={() => setScreen("about")} onActsClick={() => setScreen("acts")} onContactClick={() => setScreen("contact")} onUserManualClick={() => setScreen("user-manual")} onLoginClick={() => setScreen("login")} triggerToast={triggerToast} />
        ) : screen === "contact" ? (
          <ContactUsPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} onBackToHome={() => setScreen("landing")} onAboutClick={() => setScreen("about")} onActsClick={() => setScreen("acts")} onUserManualClick={() => setScreen("user-manual")} onNotificationSelect={(cat) => { setNotificationCategory(cat); setScreen("notifications"); }} onLoginClick={() => setScreen("login")} triggerToast={triggerToast} />
        ) : screen === "user-manual" ? (
          <UserManualPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} onBackToHome={() => setScreen("landing")} onAboutClick={() => setScreen("about")} onActsClick={() => setScreen("acts")} onContactClick={() => setScreen("contact")} onNotificationSelect={(cat) => { setNotificationCategory(cat); setScreen("notifications"); }} onLoginClick={() => setScreen("login")} triggerToast={triggerToast} />
        ) : screen === "login" ? (
          <LoginPage isDarkMode={darkMode} onToggleTheme={toggleDarkMode} onLoginSubmit={handleLoginSubmit} triggerToast={triggerToast} />
        ) : (
          <div className={`dashboard-page active ${!isSidebarActive ? "sidebar-collapsed" : ""}`}>
            
            {/* Mobile Backdrop Overlay */}
            {isSidebarActive && (
              <div className="sidebar-backdrop-overlay" onClick={() => setIsSidebarActive(false)} />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarActive ? "active" : "collapsed"}`}>
              <div className="sidebar-brand">
                <BrandLogo width={36} height={36} />
                <div className="sidebar-brand-text">
                  <h2>SwasthSetu</h2>
                </div>
              </div>

              <nav className="sidebar-menu">
                <ul>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "dashboard" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("dashboard"); }}>
                      <Icon name="layout-dashboard" />
                      <span>Dashboard</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "users" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("users"); }}>
                      <Icon name="users" />
                      <span>User Management</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "warehouses" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("warehouses"); }}>
                      <Icon name="hospital" />
                      <span>Warehouse Management</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "phcs-chcs" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("phcs-chcs"); }}>
                      <Icon name="package-check" />
                      <span>PHCs / CHCs</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "medicine-master" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("medicine-master"); }}>
                      <Icon name="pill" />
                      <span>Medicine Master</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "inventory-monitoring" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("inventory-monitoring"); }}>
                      <Icon name="bar-chart-3" />
                      <span>Inventory Monitoring</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "order-delivery" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("order-delivery"); }}>
                      <Icon name="clipboard-list" />
                      <span>Order & Delivery</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "ai-routes" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("ai-routes"); }}>
                      <Icon name="truck" />
                      <span>AI Route Monitoring</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`menu-item ${activeView === "analytics-reports" || activeView === "analytics" || activeView === "reports" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); handleNavViewClick("analytics-reports"); }}>
                      <Icon name="cpu" />
                      <span>Analytics & Reports</span>
                    </a>
                  </li>

                  <li style={{ marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #e2e8f0" }}>
                    <a href="#" className="menu-item logout-sidebar-btn" style={{ color: "#ef4444", fontWeight: "600" }} onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                      <Icon name="log-out" style={{ color: "#ef4444" }} />
                      <span>Sign Out / Logout</span>
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Enhanced Sidebar Promo / User Scope Badge */}
              <div className="sidebar-promo" style={{ margin: "16px 12px 16px 12px", padding: "14px 16px", backgroundColor: "#EFF6FF", borderRadius: "14px", border: "1px solid #BFDBFE" }}>
                <div className="promo-content">
                  <div style={{ fontSize: "10px", fontWeight: "800", color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" }}>
                    Govt. of Rajasthan (RMSCL)
                  </div>
                  <h4 style={{ fontSize: "13px", fontWeight: "800", color: "#1E3A8A", margin: 0 }}>
                    Role: {activeRole.name}
                  </h4>
                  <div style={{ display: "flex", gap: "5px", alignItems: "center", fontSize: "11px", color: "#1E40AF", marginTop: "4px", fontWeight: "600" }}>
                    <Icon name="shield-check" style={{ width: "14px", height: "14px" }} />
                    <span>Scope: {activeRole.scope}</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main workspace */}
            <main className="main-content">
              <header className="top-nav">
                <div className="nav-left">
                  <button className="btn-icon mobile-only-toggle" onClick={() => setIsSidebarActive(!isSidebarActive)} title="Toggle Navigation Menu">
                    <Icon name="menu" />
                  </button>
                  <div className="breadcrumbs">
                    <h2 style={{ fontSize: "17px", fontWeight: "700", color: "#0f172a", margin: 0, display: "block" }}>
                      {getViewTitle(activeView)}
                    </h2>
                  </div>
                </div>

                <div className="nav-right">
                  {/* PHC Facility Selector */}
                  <div className="phc-selector-wrapper" onClick={(e) => e.stopPropagation()}>
                    <div className="phc-selector" onClick={() => { setPhcDropdownOpen(!phcDropdownOpen); setProfileDropdownOpen(false); }}>
                      <Icon name="hospital" className="icon-primary" />
                      <span>{selectedPHC.name}</span>
                      <Icon name="chevron-down" className="chevron" />
                    </div>
                    <div className={`phc-dropdown ${phcDropdownOpen ? "active" : ""}`}>
                      <div className="dropdown-header">Facility Scope</div>
                      <div className={`dropdown-item ${selectedPHC.code === "PHC-KALYANPUR-32" ? "active" : ""}`} onClick={() => { setSelectedPHC({ code: "PHC-KALYANPUR-32", name: "PHC Kalyanpur" }); triggerToast("Facility Changed", "Context updated to PHC Kalyanpur", "info"); }}>
                        <strong>PHC Kalyanpur</strong>
                        <span>Jaipur Rural District</span>
                      </div>
                      <div className={`dropdown-item ${selectedPHC.code === "CHC-CHOMU-08" ? "active" : ""}`} onClick={() => { setSelectedPHC({ code: "CHC-CHOMU-08", name: "CHC Chomu" }); triggerToast("Facility Changed", "Context updated to CHC Chomu", "info"); }}>
                        <strong>CHC Chomu</strong>
                        <span>Block Central Hub</span>
                      </div>
                      <div className={`dropdown-item ${selectedPHC.code === "DDW-JAIPUR-01" ? "active" : ""}`} onClick={() => { setSelectedPHC({ code: "DDW-JAIPUR-01", name: "District Drug Warehouse DDW" }); triggerToast("Facility Changed", "Context updated to Central DDW Warehouse", "info"); }}>
                        <strong>District Warehouse DDW</strong>
                        <span>Central Distribution</span>
                      </div>
                    </div>
                  </div>

                  {/* Dark Mode Toggle Button */}
                  <button
                    className="btn-icon theme-toggle-btn"
                    onClick={() => setDarkMode(!darkMode)}
                    title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    style={{
                      marginRight: "6px",
                      color: darkMode ? "#F59E0B" : "#475569",
                      backgroundColor: darkMode ? "rgba(245, 158, 11, 0.15)" : "#F1F5F9",
                      border: darkMode ? "1px solid rgba(245, 158, 11, 0.3)" : "1px solid #E2E8F0",
                      borderRadius: "10px",
                      width: "38px",
                      height: "38px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <Icon name={darkMode ? "sun" : "moon"} style={{ width: "19px", height: "19px" }} />
                  </button>

                  {/* Notifications Bell Trigger */}
                  <div className="notification-bell-wrapper">
                    <button className="btn-icon bell-btn" onClick={() => setNotifModalOpen(true)}>
                      <Icon name="bell" />
                      <span className="bell-badge">{unreadNotifCount}</span>
                    </button>
                  </div>

                  {/* Profile dropdown */}
                  <div className="profile-dropdown-wrapper" onClick={(e) => e.stopPropagation()}>
                    <div className="profile-summary" onClick={() => { setProfileDropdownOpen(!profileDropdownOpen); setPhcDropdownOpen(false); }}>
                      <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120" alt="Dr. Alok Mathur" className="avatar" />
                      <div className="profile-meta">
                        <span className="profile-name">Dr. Alok Mathur</span>
                        <span className="profile-role">{activeRole.name}</span>
                      </div>
                      <Icon name="chevron-down" className="chevron" />
                    </div>
                    <div className={`profile-dropdown ${profileDropdownOpen ? "active" : ""}`}>
                      <a href="#" className="profile-dropdown-item" onClick={(e) => { e.preventDefault(); setActiveView("profile"); }}>
                        <Icon name="user" />
                        <span>My Profile</span>
                      </a>
                      <a href="#" className="profile-dropdown-item" onClick={(e) => { e.preventDefault(); setActiveView("settings"); }}>
                        <Icon name="settings" />
                        <span>Portal Settings</span>
                      </a>
                      <hr />
                      <a href="#" className="profile-dropdown-item logout" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                        <Icon name="log-out" />
                        <span>Sign Out</span>
                      </a>
                    </div>
                  </div>
                </div>
              </header>

              {/* Viewport Router with Suspense */}
              <div className="dashboard-viewport">
                <Suspense fallback={<ViewLoader />}>
                  {activeView === "dashboard" && (
                    <DashboardOverview
                      setActiveView={setActiveView}
                      setCurrentTab={setCurrentTab}
                      counters={counters}
                      expiries={expiries}
                      medicines={medicines}
                      indents={indents}
                      activeRole={activeRole}
                      triggerCreateWithMed={triggerCreateWithMed}
                      setVerifyReceiptItem={setVerifyReceiptItem}
                      setSelectedIndentForTracking={setSelectedIndentForTracking}
                      setCreateModalOpen={setCreateModalOpen}
                      setActiveDetailId={setActiveDetailId}
                      setDetailModalOpen={setDetailModalOpen}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "users" && (
                    <UserManagement triggerToast={triggerToast} />
                  )}

                  {activeView === "warehouses" && (
                    <WarehouseManagement triggerToast={triggerToast} />
                  )}

                  {activeView === "phcs-chcs" && (
                    <PHCsCHCsManagement triggerToast={triggerToast} />
                  )}

                  {activeView === "medicine-master" && (
                    <MedicineMaster
                      medicines={medicines}
                      setMedicines={setMedicines}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "inventory-monitoring" && (
                    <InventoryMonitoring
                      medicines={medicines}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "order-delivery" && (
                    <OrderDeliveryMonitoring
                      indents={indents}
                      fleet={fleet}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "ai-routes" && (
                    <AIRouteMonitoring triggerToast={triggerToast} />
                  )}

                  {(activeView === "analytics-reports" || activeView === "analytics" || activeView === "reports") && (
                    <AnalyticsAndReportsHub triggerToast={triggerToast} triggerCreateWithMed={triggerCreateWithMed} initialTab={activeView === "reports" ? "reports" : "analytics"} />
                  )}

                  {activeView === "stock" && (
                    <MedicineStock
                      medicines={medicines}
                      setMedicines={setMedicines}
                      stockHistory={stockHistory}
                      setStockHistory={setStockHistory}
                      triggerCreateWithMed={triggerCreateWithMed}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "indents" && (
                    <IndentManagement
                      indents={indents}
                      currentTab={currentTab}
                      setCurrentTab={setCurrentTab}
                      counters={counters}
                      setCreateModalOpen={setCreateModalOpen}
                      setActiveDetailId={setActiveDetailId}
                      setDetailModalOpen={setDetailModalOpen}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "tracking" && (
                    <OrderTracking
                      indents={indents}
                      selectedIndent={selectedIndentForTracking}
                      setSelectedIndent={setSelectedIndentForTracking}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "delivery" && (
                    <DeliveryManagement
                      fleet={fleet}
                      setFleet={setFleet}
                      indents={indents}
                      setIndents={setIndents}
                      setVerifyReceiptItem={setVerifyReceiptItem}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "ai-prediction" && (
                    <AIDemandPrediction
                      triggerCreateWithMed={triggerCreateWithMed}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "expiry" && (
                    <ExpiryManagement
                      expiries={expiries}
                      medicines={medicines}
                      triggerToast={triggerToast}
                    />
                  )}

                  {activeView === "reports" && (
                    <Reports triggerToast={triggerToast} />
                  )}

                  {activeView === "profile" && (
                    <Profile triggerToast={triggerToast} />
                  )}

                  {activeView === "settings" && (
                    <Settings triggerToast={triggerToast} />
                  )}
                </Suspense>
              </div>
            </main>

            {/* Modals & Overlays */}
            <Suspense fallback={null}>
              {createModalOpen && (
                <CreateIndentModal
                  facilityName={selectedPHC.name}
                  facilityCode={selectedPHC.code}
                  preSelectedMedicine={preSelectedMedicine}
                  medicines={medicines}
                  onSubmit={handleCreateRequisition}
                  onClose={() => { setCreateModalOpen(false); setPreSelectedMedicine(null); }}
                />
              )}

              {detailModalOpen && activeDetailItem && (
                <ViewDetailsModal
                  item={activeDetailItem}
                  facilityName={selectedPHC.name}
                  onClose={() => { setDetailModalOpen(false); setActiveDetailId(null); }}
                  onCancelIndent={handleCancelIndent}
                  triggerToast={triggerToast}
                />
              )}

              {verifyReceiptItem && (
                <VerifyReceiptModal
                  shipment={verifyReceiptItem}
                  onClose={() => setVerifyReceiptItem(null)}
                  onConfirm={handleConfirmShipmentReceipt}
                />
              )}

              {notifModalOpen && (
                <NotificationsModal
                  notifications={notifications}
                  setNotifications={setNotifications}
                  onClose={() => setNotifModalOpen(false)}
                  triggerToast={triggerToast}
                />
              )}
            </Suspense>

          </div>
        )}
      </Suspense>
    </React.Fragment>
  );
}
