import React, { useState, useEffect, useMemo } from 'react';
import Icon from './components/Icon.jsx';
import LandingPage from './components/LandingPage.jsx';
import LoginPage from './components/LoginPage.jsx';
import DashboardOverview from './components/DashboardOverview.jsx';
import MedicineStock from './components/MedicineStock.jsx';
import IndentManagement from './components/IndentManagement.jsx';
import ReceivedSupplies from './components/ReceivedSupplies.jsx';
import ExpiryAlerts from './components/ExpiryAlerts.jsx';
import Reports from './components/Reports.jsx';
import Profile from './components/Profile.jsx';
import Settings from './components/Settings.jsx';
import CreateIndentModal from './components/CreateIndentModal.jsx';
import ViewDetailsModal from './components/ViewDetailsModal.jsx';
import VerifyReceiptModal from './components/VerifyReceiptModal.jsx';

import {
  INITIAL_MEDICINES,
  INITIAL_INDENTS,
  ID_PREFIX,
  formatDateToString,
  getDateAgo
} from './data/mockData.js';

export default function App() {
  // Screen and View routing
  const [screen, setScreen] = useState("landing"); // "landing", "login", or "dashboard"
  const [activeView, setActiveView] = useState("dashboard"); // "dashboard", "stock", "indents", "received", "expiry", "reports", "profile", "settings"
  const [currentTab, setCurrentTab] = useState("all");

  // Global states
  const [indents, setIndents] = useState(INITIAL_INDENTS);
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [selectedPHC, setSelectedPHC] = useState({ code: "PHC-KALYANPUR-32", name: "PHC Kalyanpur" });
  const [preSelectedMedicine, setPreSelectedMedicine] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Transit ledger state
  const [receivedSupplies, setReceivedSupplies] = useState([
    {
      id: "TRK-2026-07-2204",
      indentId: `${ID_PREFIX}0012`,
      date: formatDateToString(getDateAgo(0, 1, 0)),
      source: "Jaipur Central WH",
      status: "Shipped",
      progress: 68,
      temperature: "4.1 °C",
      eta: "In Transit (2.5 hrs)",
      medicines: [
        { name: "Paracetamol 500mg", qty: 50, unit: "Tablets" },
        { name: "Amoxicillin 250mg", qty: 30, unit: "Capsules" }
      ]
    },
    {
      id: "REC-2026-07-9801",
      indentId: `${ID_PREFIX}0011`,
      date: formatDateToString(getDateAgo(0, 2, 0)),
      source: "Jaipur Central WH",
      status: "Verified",
      progress: 100,
      temperature: "4.5 °C",
      eta: "Delivered",
      medicines: [
        { name: "Metformin 500mg", qty: 50, unit: "Tablets" },
        { name: "Amlodipine 5mg", qty: 30, unit: "Tablets" },
        { name: "Cetirizine 10mg", qty: 16, unit: "Tablets" }
      ]
    },
    {
      id: "REC-2026-07-9799",
      indentId: `${ID_PREFIX}0010`,
      date: formatDateToString(getDateAgo(1, 4, 0)),
      source: "Jaipur Central WH",
      status: "Pending Verification",
      progress: 100,
      temperature: "5.1 °C",
      eta: "Arrived",
      medicines: [
        { name: "Azithromycin 500mg", qty: 40, unit: "Tablets" },
        { name: "ORS Powder", qty: 20, unit: "Sachets" },
        { name: "Zinc Sulphate", qty: 12, unit: "Tablets" }
      ]
    },
    {
      id: "REC-2026-07-9504",
      indentId: `${ID_PREFIX}0007`,
      date: formatDateToString(getDateAgo(3, 8, 0)),
      source: "Jaipur Central WH",
      status: "Verified",
      progress: 100,
      temperature: "4.8 °C",
      eta: "Delivered",
      medicines: [
        { name: "Paracetamol 500mg", qty: 40, unit: "Tablets" },
        { name: "Ibuprofen 400mg", qty: 20, unit: "Tablets" }
      ]
    }
  ]);

  // Expiry alerts state
  const [expiries, setExpiries] = useState([
    { id: "E01", name: "Azithromycin 500mg", batch: "AZ-893", qty: 40, expDate: formatDateToString(getDateAgo(-12)), daysLeft: 12, status: "Critical" },
    { id: "E02", name: "Ibuprofen 400mg", batch: "IB-382", qty: 10, expDate: formatDateToString(getDateAgo(-18)), daysLeft: 18, status: "Warning" },
    { id: "E03", name: "Amoxicillin 250mg", batch: "AM-102", qty: 35, expDate: formatDateToString(getDateAgo(-25)), daysLeft: 25, status: "Warning" },
    { id: "E04", name: "ORS Powder", batch: "ORS-721", qty: 150, expDate: formatDateToString(getDateAgo(-29)), daysLeft: 29, status: "Warning" }
  ]);

  // UI state toggles
  const [isSidebarActive, setIsSidebarActive] = useState(false);
  const [sidebarAccordionOpen, setSidebarAccordionOpen] = useState(true);
  const [phcDropdownOpen, setPhcDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Modal overlays state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [activeDetailId, setActiveDetailId] = useState(null);
  const [verifyReceiptItem, setVerifyReceiptItem] = useState(null);

  // Toast notifier helper
  const triggerToast = (title, message, type = "success") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type, active: false }]);

    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, active: true } : t)));
    }, 50);

    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, active: false } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 400);
    }, 4500);
  };

  // Close dropdowns on outer window click
  useEffect(() => {
    const closeAll = () => {
      setPhcDropdownOpen(false);
      setNotifDropdownOpen(false);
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
      dispatched: indents.filter(i => i.status === "Dispatched").length,
      received: receivedSupplies.filter(s => s.status === "Verified").length
    };
  }, [indents, receivedSupplies]);

  // Detailed Modal Item
  const activeDetailItem = useMemo(() => {
    return indents.find(i => i.id === activeDetailId) || null;
  }, [indents, activeDetailId]);

  // Auth Handlers
  const handleLoginSubmit = (phcCode, username) => {
    const parts = phcCode.split("-");
    const humanName = parts.length > 1 ? parts[0] + " " + parts[1].charAt(0).toUpperCase() + parts[1].slice(1).toLowerCase() : phcCode;
    setSelectedPHC({ code: phcCode, name: humanName });
    triggerToast("Authorization Successful", `Welcome back, Pharmacist Ritu Sharma. Facility: ${humanName}`, "success");
    setScreen("dashboard");
    setActiveView("dashboard");
  };

  const handleLogout = () => {
    setScreen("landing");
    triggerToast("Signed Out", "You have logged out of the Pharmacist Portal successfully.", "info");
  };

  // Action Handlers
  const handleCreateRequisition = (newRequisition) => {
    setIndents(prev => [newRequisition, ...prev]);
    setCreateModalOpen(false);
    setPreSelectedMedicine(null);
    triggerToast("Requisition Submitted", `Indent ${newRequisition.id} has been successfully raised. Pending approval.`, "success");
  };

  const handleCancelIndent = (id) => {
    if (confirm(`Are you sure you want to cancel Indent ${id}?`)) {
      setIndents(prev => prev.filter(ind => ind.id !== id));
      setDetailModalOpen(false);
      triggerToast("Indent Cancelled", `Indent ${id} has been deleted successfully.`, "info");
    }
  };

  const handleConfirmShipmentReceipt = (shipmentId, checkedMeds) => {
    // 1. Update Shipment Status in Received Supplies state
    setReceivedSupplies(prev => prev.map(ship => {
      if (ship.id === shipmentId) {
        return { ...ship, status: "Verified" };
      }
      return ship;
    }));

    // 2. Increment active stock levels of matching medicines
    const shipmentItem = receivedSupplies.find(s => s.id === shipmentId);
    if (shipmentItem) {
      setMedicines(prevMeds => prevMeds.map(med => {
        const arrivingMed = shipmentItem.medicines.find(m => m.name === med.name);
        if (arrivingMed) {
          return { ...med, stock: med.stock + arrivingMed.qty };
        }
        return med;
      }));
    }

    setVerifyReceiptItem(null);
    triggerToast("Shipment Verified", `Supplies from ${shipmentId} have been successfully verified and added to active inventory.`, "success");
  };

  const triggerCreateWithMed = (medId) => {
    setPreSelectedMedicine(medId);
    setCreateModalOpen(true);
  };

  return (
    <React.Fragment>
      {/* Toast Alert Banner Stack */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type} ${toast.active ? "active" : ""}`}>
            <div className="toast-icon">
              <Icon name={toast.type === "success" ? "check-circle-2" : (toast.type === "info" ? "info" : (toast.type === "warning" ? "alert-triangle" : "x-circle"))} />
            </div>
            <div className="toast-content">
              <h4>{toast.title}</h4>
              <p>{toast.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Screen Router */}
      {screen === "landing" ? (
        <LandingPage onLoginClick={() => setScreen("login")} triggerToast={triggerToast} />
      ) : screen === "login" ? (
        <LoginPage onLoginSubmit={handleLoginSubmit} triggerToast={triggerToast} />
      ) : (
        <div className="dashboard-page active">
          
          {/* Sidebar */}
          <aside className={`sidebar ${isSidebarActive ? "active" : ""}`}>
            <div className="sidebar-brand">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L4 14V24C4 35 12.3 43.4 24 46C35.7 43.4 44 35 44 24V14L24 4Z" fill="url(#sidebar-logo-grad)" />
                <path d="M24 14V34" stroke="white" strokeWidth="5" strokeLinecap="round" />
                <path d="M14 24H34" stroke="white" strokeWidth="5" strokeLinecap="round" />
                <defs>
                  <linearGradient id="sidebar-logo-grad" x1="4" y1="4" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00b4db" />
                    <stop offset="1" stopColor="#2e7d32" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="sidebar-brand-text">
                <h2>ArogyaReach</h2>
                <span>Pharmacist Portal</span>
              </div>
            </div>

            <nav className="sidebar-menu">
              <ul>
                <li>
                  <a href="#" className={`menu-item ${activeView === "dashboard" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("dashboard"); setIsSidebarActive(false); }}>
                    <Icon name="layout-dashboard" />
                    <span>Dashboard</span>
                  </a>
                </li>
                <li>
                  <a href="#" className={`menu-item ${activeView === "stock" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("stock"); setIsSidebarActive(false); }}>
                    <Icon name="pill" />
                    <span>Medicine Stock</span>
                  </a>
                </li>
                <li className={`menu-group ${sidebarAccordionOpen ? "active" : ""}`}>
                  <a href="#" className={`menu-item ${activeView === "indents" ? "active-parent" : ""}`} onClick={(e) => { e.preventDefault(); setSidebarAccordionOpen(!sidebarAccordionOpen); setActiveView("indents"); }}>
                    <Icon name="clipboard-list" />
                    <span>Indent Management</span>
                    <Icon name="chevron-down" className="chevron-icon" />
                  </a>
                  {sidebarAccordionOpen && (
                    <ul className="submenu">
                      <li>
                        <a href="#" className="submenu-item" onClick={(e) => { e.preventDefault(); setPreSelectedMedicine(null); setCreateModalOpen(true); setIsSidebarActive(false); }}>
                          <Icon name="plus-circle" />
                          <span>Create New Indent</span>
                        </a>
                      </li>
                      <li>
                        <a href="#" className={`submenu-item ${(activeView === "indents" && currentTab === "all") ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("indents"); setCurrentTab("all"); setIsSidebarActive(false); }}>
                          <Icon name="folder-open" />
                          <span>My Indents</span>
                        </a>
                      </li>
                      <li>
                        <a href="#" className={`submenu-item ${(activeView === "indents" && currentTab === "dispatched") ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("indents"); setCurrentTab("dispatched"); setIsSidebarActive(false); }}>
                          <Icon name="history" />
                          <span>Indent History</span>
                        </a>
                      </li>
                    </ul>
                  )}
                </li>
                <li>
                  <a href="#" className={`menu-item ${activeView === "received" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("received"); setIsSidebarActive(false); }}>
                    <Icon name="truck" />
                    <span>Received Supplies</span>
                    {receivedSupplies.some(s => s.status === "Pending Verification" || s.status === "Shipped") && (
                      <span className="badge badge-warning">Act</span>
                    )}
                  </a>
                </li>
                <li>
                  <a href="#" className={`menu-item ${activeView === "expiry" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("expiry"); setIsSidebarActive(false); }}>
                    <Icon name="alert-triangle" />
                    <span>Expiry Alerts</span>
                    {expiries.length > 0 && (
                      <span className="badge badge-warning" style={{ backgroundColor: "var(--color-rejected-bg)", color: "var(--color-rejected)" }}>{expiries.length}</span>
                    )}
                  </a>
                </li>
                <li>
                  <a href="#" className={`menu-item ${activeView === "reports" ? "active" : ""}`} onClick={(e) => { e.preventDefault(); setActiveView("reports"); setIsSidebarActive(false); }}>
                    <Icon name="bar-chart-3" />
                    <span>Analytics Reports</span>
                  </a>
                </li>
              </ul>
            </nav>

            <div className="sidebar-promo">
              <div className="promo-content">
                <h4>Cold Chain Alert</h4>
                <div style={{ display: "flex", gap: "6px", alignItems: "center", fontSize: "11px", color: "var(--secondary-dark)", marginTop: "4px" }}>
                  <Icon name="shield-check" />
                  <span>Logistics Normal</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main workspace */}
          <main className="main-content">
            <header className="top-nav">
              <div className="nav-left">
                <button className="btn-icon" onClick={() => setIsSidebarActive(!isSidebarActive)}>
                  <Icon name="menu" />
                </button>
                <div className="breadcrumbs">
                  <h2>{activeView.charAt(0).toUpperCase() + activeView.slice(1)}</h2>
                  <div className="breadcrumb-trail" style={{ display: "flex" }}>
                    <span>Dashboard</span>
                    <Icon name="chevron-right" />
                    <span className="active">
                      {activeView === "dashboard" ? "Overview" : (activeView === "stock" ? "Medicine Stock" : (activeView === "indents" ? "Indent Management" : (activeView === "received" ? "Received Supplies" : (activeView === "expiry" ? "Expiry Alerts" : (activeView === "reports" ? "Analytics Reports" : activeView.charAt(0).toUpperCase() + activeView.slice(1))))))}
                    </span>
                  </div>
                </div>
              </div>

              <div className="nav-right">
                {/* PHC Facility Selector */}
                <div className="phc-selector-wrapper" onClick={(e) => e.stopPropagation()}>
                  <div className="phc-selector" onClick={() => { setPhcDropdownOpen(!phcDropdownOpen); setNotifDropdownOpen(false); setProfileDropdownOpen(false); }}>
                    <Icon name="hospital" className="icon-primary" />
                    <span>{selectedPHC.name}</span>
                    <Icon name="chevron-down" className="chevron" />
                  </div>
                  <div className={`phc-dropdown ${phcDropdownOpen ? "active" : ""}`}>
                    <div className="dropdown-header">Select Facility</div>
                    <div className={`dropdown-item ${selectedPHC.code === "PHC-KALYANPUR-32" ? "active" : ""}`} onClick={() => { setSelectedPHC({ code: "PHC-KALYANPUR-32", name: "PHC Kalyanpur" }); triggerToast("Facility Changed", "Switched context to PHC Kalyanpur", "info"); }}>
                      <strong>PHC Kalyanpur</strong>
                      <span>PHC-KALYANPUR-32 (Primary Health Center)</span>
                    </div>
                    <div className={`dropdown-item ${selectedPHC.code === "CHC-CHOMU-08" ? "active" : ""}`} onClick={() => { setSelectedPHC({ code: "CHC-CHOMU-08", name: "CHC Chomu" }); triggerToast("Facility Changed", "Switched context to CHC Chomu", "info"); }}>
                      <strong>CHC Chomu</strong>
                      <span>CHC-CHOMU-08 (Community Health Center)</span>
                    </div>
                    <div className={`dropdown-item ${selectedPHC.code === "PHC-GOVINDGARH-15" ? "active" : ""}`} onClick={() => { setSelectedPHC({ code: "PHC-GOVINDGARH-15", name: "PHC Govindgarh" }); triggerToast("Facility Changed", "Switched context to PHC Govindgarh", "info"); }}>
                      <strong>PHC Govindgarh</strong>
                      <span>PHC-GOVINDGARH-15 (Primary Health Center)</span>
                    </div>
                  </div>
                </div>

                {/* Notifications Bell */}
                <div className="notification-bell-wrapper" onClick={(e) => e.stopPropagation()}>
                  <button className="btn-icon bell-btn" onClick={() => { setNotifDropdownOpen(!notifDropdownOpen); setPhcDropdownOpen(false); setProfileDropdownOpen(false); }}>
                    <Icon name="bell" />
                    <span className="bell-badge">4</span>
                  </button>
                  <div className={`notification-dropdown ${notifDropdownOpen ? "active" : ""}`}>
                    <div className="notif-header">
                      <h3>Notifications</h3>
                      <button className="btn-text" onClick={() => triggerToast("Notifications", "All notifications marked as read.", "success")}>Mark all read</button>
                    </div>
                    <div className="notif-list">
                      <div className="notif-item unread" onClick={() => { setActiveView("indents"); setCurrentTab("approved"); }}>
                        <div className="notif-icon success"><Icon name="check-circle-2" /></div>
                        <div className="notif-body">
                          <p>Indent <strong>{ID_PREFIX}0011</strong> has been approved by Warehouse Jaipur.</p>
                          <span>2 hours ago</span>
                        </div>
                      </div>
                      <div className="notif-item unread" onClick={() => { setActiveView("received"); }}>
                        <div className="notif-icon info"><Icon name="truck" /></div>
                        <div className="notif-body">
                          <p>Supply in transit for Indent <strong>{ID_PREFIX}0012</strong>. ETA: 2.5 hours.</p>
                          <span>Just Now</span>
                        </div>
                      </div>
                      <div className="notif-item warning" onClick={() => { setActiveView("expiry"); }}>
                        <div className="notif-icon warn" style={{ color: "var(--color-pending)", backgroundColor: "var(--color-pending-bg)" }}><Icon name="alert-triangle" /></div>
                        <div className="notif-body">
                          <p><strong>{expiries.length} Critical Items</strong> approaching expiry in next 30 days.</p>
                          <span>2 days ago</span>
                        </div>
                      </div>
                      <div className="notif-item error" onClick={() => { setActiveView("indents"); setCurrentTab("rejected"); }}>
                        <div className="notif-icon danger"><Icon name="x-circle" /></div>
                        <div className="notif-body">
                          <p>Indent <strong>{ID_PREFIX}0009</strong> was rejected due to budget threshold.</p>
                          <span>3 days ago</span>
                        </div>
                      </div>
                    </div>
                    <div className="notif-footer">
                      <a href="#" onClick={(e) => { e.preventDefault(); triggerToast("Notifications", "Navigating to notifications tab", "info"); }}>View All Notifications</a>
                    </div>
                  </div>
                </div>

                {/* Profile menu */}
                <div className="profile-dropdown-wrapper" onClick={(e) => e.stopPropagation()}>
                  <div className="profile-summary" onClick={() => { setProfileDropdownOpen(!profileDropdownOpen); setPhcDropdownOpen(false); setNotifDropdownOpen(false); }}>
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Pharmacist" className="avatar" />
                    <div className="profile-meta">
                      <span className="profile-name">Ritu Sharma</span>
                      <span className="profile-role">Pharmacist</span>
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

            {/* Dashboard Viewport routing */}
            <div className="dashboard-viewport">
              {activeView === "dashboard" && (
                <DashboardOverview
                  setActiveView={setActiveView}
                  setCurrentTab={setCurrentTab}
                  counters={counters}
                  expiries={expiries}
                  medicines={medicines}
                  receivedSupplies={receivedSupplies}
                  triggerCreateWithMed={triggerCreateWithMed}
                  setVerifyReceiptItem={setVerifyReceiptItem}
                />
              )}

              {activeView === "stock" && (
                <MedicineStock
                  medicines={medicines}
                  triggerCreateWithMed={triggerCreateWithMed}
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

              {activeView === "received" && (
                <ReceivedSupplies
                  receivedSupplies={receivedSupplies}
                  setVerifyReceiptItem={setVerifyReceiptItem}
                />
              )}

              {activeView === "expiry" && (
                <ExpiryAlerts
                  expiries={expiries}
                  setExpiries={setExpiries}
                  triggerToast={triggerToast}
                />
              )}

              {activeView === "reports" && (
                <Reports />
              )}

              {activeView === "profile" && (
                <Profile triggerToast={triggerToast} />
              )}

              {activeView === "settings" && (
                <Settings triggerToast={triggerToast} />
              )}
            </div>
          </main>

          {/* Modal Overlays */}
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

        </div>
      )}
    </React.Fragment>
  );
}
