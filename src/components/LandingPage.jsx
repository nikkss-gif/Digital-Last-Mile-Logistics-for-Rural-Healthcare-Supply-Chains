import React, { useState, useEffect } from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import Footer from './Footer.jsx';
import TopGovHeader from './TopGovHeader.jsx';

// Smooth Animated Count-Up Number Component
const AnimatedCounter = ({ target, suffix = "", prefix = "", decimals = 0, isFormatted = false }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 2200; // 2.2s smooth cubic ease-out animation

    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Smooth cubic ease-out curve
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      
      setCount(easeOutProgress * target);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [target]);

  let displayStr = "";
  if (isFormatted) {
    displayStr = Math.floor(count).toLocaleString();
  } else if (decimals > 0) {
    displayStr = count.toFixed(decimals);
  } else {
    displayStr = Math.floor(count).toString();
  }

  return (
    <span>
      {prefix}{displayStr}{suffix}
    </span>
  );
};

export default function LandingPage({
  isDarkMode: externalIsDarkMode,
  onToggleTheme,
  onLoginClick,
  onAboutClick,
  onActsClick,
  onContactClick,
  onUserManualClick,
  onNotificationSelect,
  triggerToast
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeWhyNode, setActiveWhyNode] = useState(0);
  const [internalDarkMode, setInternalDarkMode] = useState(() => localStorage.getItem("swasthsetu_landing_dark") !== "false");
  const isDarkMode = externalIsDarkMode !== undefined ? externalIsDarkMode : internalDarkMode;

  const toggleTheme = () => {
    if (onToggleTheme) {
      onToggleTheme();
    } else {
      setInternalDarkMode(prev => {
        const next = !prev;
        localStorage.setItem("swasthsetu_landing_dark", next ? "true" : "false");
        return next;
      });
    }
  };

  // Modals & Dropdown States
  const [showActsModal, setShowActsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWhyNode(prev => (prev + 1) % 6);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e, id) => {
    if (e && e.preventDefault) e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const statisticsData = [
    { label: "Warehouses Connected", target: 33, suffix: " DDW", decimals: 0, isFormatted: false, sub: "District Drug Hubs", icon: "hospital", color: isDarkMode ? "#38BDF8" : "#2563EB" },
    { label: "PHCs & CHCs Connected", target: 2450, suffix: "+", decimals: 0, isFormatted: true, sub: "Primary Health Facilities", icon: "activity", color: isDarkMode ? "#2DD4BF" : "#14B8A6" },
    { label: "Orders Delivered", target: 98400, suffix: "+", decimals: 0, isFormatted: true, sub: "Seamless Indent Shipments", icon: "box", color: isDarkMode ? "#34D399" : "#10B981" },
    { label: "Active Deliveries", target: 142, suffix: " Vans", decimals: 0, isFormatted: false, sub: "Live Telematics In-Transit", icon: "truck", color: isDarkMode ? "#A855F7" : "#7C3AED" },
    { label: "Inventory Accuracy", target: 99.8, suffix: "%", decimals: 1, isFormatted: false, sub: "Automated Digital Audit", icon: "shield-check", color: isDarkMode ? "#60A5FA" : "#0284C7" },
    { label: "Delivery Success Rate", target: 99.4, suffix: "%", decimals: 1, isFormatted: false, sub: "SLA On-Time Completion", icon: "check-circle", color: isDarkMode ? "#10B981" : "#059669" }
  ];

  return (
    <div id="main-content" style={{
      fontFamily: "'Inter', 'Google Sans', sans-serif",
      color: isDarkMode ? "#F8FAFC" : "#0F172A",
      backgroundColor: isDarkMode ? "#06152B" : "#FFFFFF",
      width: "100%",
      overflowX: "hidden",
      transition: "background-color 0.3s ease, color 0.3s ease"
    }}>
      
      {/* TOP GOVERNMENT OF INDIA ACCESSIBILITY & UTILITY HEADER BAR */}
      <TopGovHeader
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onAboutClick={onAboutClick}
        onActsClick={onActsClick}
        onContactClick={onContactClick}
        onLoginClick={onLoginClick}
      />

      {/* TOP GAP BACKDROP BLUR OVERLAY (Blurs any content scrolling above the floating pill) */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: scrolled ? "20px" : "0px",
        zIndex: 999,
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        backgroundColor: scrolled
          ? (isDarkMode ? "rgba(6, 21, 43, 0.75)" : "rgba(255, 255, 255, 0.75)")
          : "transparent",
        transition: "all 0.35s ease",
        pointerEvents: "none"
      }} />

      {/* 1. ULTRA-PREMIUM FLOATING GLASSMORPHISM NAVBAR (WITH LIGHT/DARK TOGGLE) */}
      <header style={{
        position: "fixed",
        top: scrolled ? "12px" : "34px",
        left: scrolled ? "24px" : "0px",
        right: scrolled ? "24px" : "0px",
        zIndex: 1000,
        backgroundColor: scrolled
          ? (isDarkMode ? "rgba(6, 21, 43, 0.92)" : "rgba(255, 255, 255, 0.92)")
          : (isDarkMode ? "rgba(6, 21, 43, 0.85)" : "rgba(255, 255, 255, 0.96)"),
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        border: scrolled
          ? (isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.12)" : "1.5px solid rgba(226, 232, 240, 0.9)")
          : (isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(226, 232, 240, 0.6)"),
        borderRadius: scrolled ? "24px" : "0px",
        boxShadow: scrolled
          ? (isDarkMode ? "0 20px 40px -15px rgba(0, 0, 0, 0.5)" : "0 20px 40px -15px rgba(15, 23, 42, 0.12)")
          : (isDarkMode ? "0 4px 20px rgba(0, 0, 0, 0.2)" : "0 4px 20px rgba(15, 23, 42, 0.04)"),
        transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        height: "76px",
        display: "flex",
        alignItems: "center"
      }}>
        <div style={{ maxWidth: "100%", width: "100%", padding: "0 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          
          {/* Brand Logo & State Emblem */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }} onClick={(e) => handleSmoothScroll(e, 'hero')}>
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

          {/* Simple & Elegant Navigation Links Capsule */}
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
            <a
              href="#hero"
              onClick={(e) => handleSmoothScroll(e, 'hero')}
              style={{
                fontSize: "16px",
                fontWeight: "700",
                color: "#FFFFFF",
                backgroundColor: "#2563EB",
                padding: "8px 18px",
                borderRadius: "20px",
                textDecoration: "none",
                boxShadow: "0 2px 8px rgba(37, 99, 235, 0.4)",
                transition: "all 0.2s ease",
                flexShrink: 0,
                cursor: "pointer"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.04)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              Home
            </a>

            <a
              href="#features"
              onClick={(e) => { e.preventDefault(); if (onAboutClick) onAboutClick(); }}
              style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#334155", padding: "8px 18px", borderRadius: "20px", textDecoration: "none", cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = isDarkMode ? "#FFFFFF" : "#2563EB"}
              onMouseLeave={(e) => e.currentTarget.style.color = isDarkMode ? "#CBD5E1" : "#334155"}
            >
              About Us
            </a>

            <a
              href="#acts"
              onClick={(e) => { e.preventDefault(); if (onActsClick) onActsClick(); }}
              style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#334155", padding: "8px 18px", borderRadius: "20px", textDecoration: "none", cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = isDarkMode ? "#FFFFFF" : "#2563EB"}
              onMouseLeave={(e) => e.currentTarget.style.color = isDarkMode ? "#CBD5E1" : "#334155"}
            >
              Acts & Rules
            </a>

            <NotificationDropdown onSelectCategory={onNotificationSelect} isDarkBg={isDarkMode} />

            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); if (onContactClick) onContactClick(); }}
              style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#334155", padding: "8px 18px", borderRadius: "20px", textDecoration: "none", cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = isDarkMode ? "#FFFFFF" : "#2563EB"}
              onMouseLeave={(e) => e.currentTarget.style.color = isDarkMode ? "#CBD5E1" : "#334155"}
            >
              Contact Us
            </a>

            <button
              onClick={onUserManualClick}
              style={{ fontSize: "16px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#334155", backgroundColor: "transparent", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer", transition: "color 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.color = isDarkMode ? "#FFFFFF" : "#2563EB"}
              onMouseLeave={(e) => e.currentTarget.style.color = isDarkMode ? "#CBD5E1" : "#334155"}
            >
              Help
            </button>
          </nav>

          {/* Right CTA Action Group + Light/Dark Mode Switcher */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            
            {/* Dynamic Light / Dark Mode Compact Icon Button */}
            <button
              onClick={toggleTheme}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#F1F5F9",
                color: isDarkMode ? "#FDBA74" : "#1E293B",
                border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #CBD5E1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: isDarkMode ? "0 4px 12px rgba(0, 0, 0, 0.3)" : "0 2px 8px rgba(15, 23, 42, 0.05)",
                transition: "all 0.25s ease",
                flexShrink: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.borderColor = isDarkMode ? "#FDBA74" : "#2563EB";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.2)" : "#CBD5E1";
              }}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <Icon name={isDarkMode ? "sun" : "moon"} style={{ width: "20px", height: "20px", color: isDarkMode ? "#FDBA74" : "#2563EB" }} />
            </button>

            <button
              onClick={onLoginClick}
              style={{
                backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#1E293B",
                color: "#FFFFFF",
                border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.16)" : "none",
                padding: "11px 22px",
                borderRadius: "20px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                transition: "all 0.25s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDarkMode ? "rgba(255, 255, 255, 0.15)" : "#0F172A";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#1E293B";
                e.currentTarget.style.transform = "none";
              }}
            >
              Sign In
            </button>

            <button
              onClick={onLoginClick}
              style={{
                background: "linear-gradient(135deg, #2563EB 0%, #0D9488 100%)",
                color: "#FFFFFF",
                border: "none",
                padding: "11px 24px",
                borderRadius: "20px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 6px 20px rgba(37, 99, 235, 0.35)",
                transition: "all 0.25s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1.5px)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(37, 99, 235, 0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(37, 99, 235, 0.35)";
              }}
            >
              Sign Up
            </button>

          </div>

        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section id="hero" style={{
        paddingTop: "150px",
        paddingBottom: "90px",
        background: isDarkMode
          ? "radial-gradient(90% 100% at 50% 0%, #0B192C 0%, #06152B 70%, #030C1B 100%)"
          : "radial-gradient(90% 100% at 50% 0%, #F0FDFA 0%, #EFF6FF 50%, #FFFFFF 100%)",
        position: "relative"
      }}>
        <div style={{ maxWidth: "100%", width: "100%", padding: "0 40px" }}>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center" }}>
            
            {/* Left Content */}
            <div>

              <h1 style={{
                fontSize: "60px",
                fontWeight: "900",
                lineHeight: "1.15",
                color: isDarkMode ? "#FFFFFF" : "#0F172A",
                marginBottom: "24px",
                letterSpacing: "-1.4px"
              }}>
                Digital Supply Chain &{" "}
                <span className={isDarkMode ? "hero-gradient-text-dark" : "hero-gradient-text-light"}>
                  Last-Mile Healthcare
                </span>
              </h1>

              <p style={{
                fontSize: "21px",
                lineHeight: "1.65",
                color: isDarkMode ? "#94A3B8" : "#334155",
                marginBottom: "40px",
                fontWeight: "500",
                maxWidth: "640px"
              }}>
                Intelligent command portal connecting 33 District Warehouses & 2,450+ PHCs with cold-chain telematics and real-time inventory visibility.
              </p>

              {/* 3 Micro Metrics Cards */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "16px",
                borderTop: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.1)" : "1.5px solid #E2E8F0",
                paddingTop: "28px"
              }}>
                <div
                  style={{
                    backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.75)" : "#FFFFFF",
                    padding: "16px 18px",
                    borderRadius: "16px",
                    border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.12)" : "1.5px solid #CBD5E1",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: isDarkMode ? "none" : "0 4px 12px rgba(15, 23, 42, 0.04)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.borderColor = "#2563EB";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.12)" : "#CBD5E1";
                  }}
                >
                  <div style={{ fontSize: "28px", fontWeight: "900", color: isDarkMode ? "#60A5FA" : "#1D4ED8" }}>
                    <AnimatedCounter target={33} suffix=" DDW" />
                  </div>
                  <div style={{ fontSize: "14.5px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#334155", marginTop: "4px" }}>District Drug Hubs</div>
                </div>

                <div
                  style={{
                    backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.75)" : "#FFFFFF",
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.12)" : "1.5px solid #CBD5E1",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: isDarkMode ? "none" : "0 4px 12px rgba(15, 23, 42, 0.04)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.borderColor = "#2DD4BF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.12)" : "#CBD5E1";
                  }}
                >
                  <div style={{ fontSize: "20px", fontWeight: "900", color: isDarkMode ? "#2DD4BF" : "#0F766E" }}>&lt; 24h SLA</div>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#334155", marginTop: "2px" }}>Guaranteed Delivery</div>
                </div>

                <div
                  style={{
                    backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.75)" : "#FFFFFF",
                    padding: "14px 16px",
                    borderRadius: "16px",
                    border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.12)" : "1.5px solid #CBD5E1",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: isDarkMode ? "none" : "0 4px 12px rgba(15, 23, 42, 0.04)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.borderColor = "#34D399";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.12)" : "#CBD5E1";
                  }}
                >
                  <div style={{ fontSize: "20px", fontWeight: "900", color: isDarkMode ? "#34D399" : "#047857" }}>
                    <AnimatedCounter target={99.8} suffix="%" decimals={1} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#334155", marginTop: "2px" }}>FEFO Audit Rating</div>
                </div>
              </div>

            </div>

            {/* Right Visual: Isometric Telematics Vector Diagram */}
            <div style={{ position: "relative" }}>
              <div style={{
                backgroundColor: isDarkMode ? "#0B192C" : "#FFFFFF",
                borderRadius: "24px",
                boxShadow: isDarkMode
                  ? "0 25px 60px -15px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.12)"
                  : "0 20px 50px -10px rgba(37, 99, 235, 0.15), 0 0 0 1px rgba(226, 232, 240, 0.8)",
                padding: "24px",
                position: "relative",
                overflow: "hidden"
              }}>
                
                {/* Visual Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #F1F5F9", paddingBottom: "14px", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#EF4444" }}></div>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#F59E0B" }}></div>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#10B981" }}></div>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#475569", marginLeft: "6px" }}>
                      Rajasthan Supply Command Topology
                    </span>
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: "700", backgroundColor: isDarkMode ? "rgba(16, 185, 129, 0.2)" : "#ECFDF5", color: isDarkMode ? "#34D399" : "#059669", padding: "3px 10px", borderRadius: "12px", border: isDarkMode ? "1px solid rgba(16, 185, 129, 0.3)" : "none" }}>
                    ● Real-Time Feed
                  </span>
                </div>

                {/* SVG Visual Diagram */}
                <svg viewBox="0 0 540 380" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", display: "block" }}>
                  <rect width="540" height="380" rx="16" fill={isDarkMode ? "#06152B" : "#F8FAFC"} />
                  
                  {/* Grid Lines */}
                  <path d="M 0 95 H 540 M 0 190 H 540 M 0 285 H 540" stroke={isDarkMode ? "rgba(255, 255, 255, 0.06)" : "#E2E8F0"} strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M 135 0 V 380 M 270 0 V 380 M 405 0 V 380" stroke={isDarkMode ? "rgba(255, 255, 255, 0.06)" : "#E2E8F0"} strokeWidth="1" strokeDasharray="4 4" />

                  {/* Dynamic CSS Keyframes for Continuous Flowing Line Animation */}
                  <defs>
                    <style>{`
                      @keyframes flowSupplyLine {
                        0% { stroke-dashoffset: 24; }
                        100% { stroke-dashoffset: 0; }
                      }
                    `}</style>
                  </defs>

                  {/* Flowing Animated Supply Line Paths */}
                  <path d="M 175 117 C 200 117, 205 187, 220 187" stroke="#2563EB" strokeWidth="3.5" strokeDasharray="6 6" fill="none" style={{ animation: "flowSupplyLine 1s linear infinite" }} />
                  <path d="M 360 187 C 375 187, 375 287, 385 287" stroke="#0D9488" strokeWidth="3.5" strokeDasharray="6 6" fill="none" style={{ animation: "flowSupplyLine 1s linear infinite" }} />

                  {/* Continuously Moving Signal Pulse Dots Along Path */}
                  <g>
                    <circle r="5" fill="#2563EB">
                      <animateMotion path="M 175 117 C 200 117, 205 187, 220 187" dur="2.2s" repeatCount="indefinite" />
                    </circle>
                    <circle r="8" fill="#3B82F6" opacity="0.4">
                      <animateMotion path="M 175 117 C 200 117, 205 187, 220 187" dur="2.2s" repeatCount="indefinite" />
                    </circle>
                  </g>

                  <g>
                    <circle r="5" fill="#0D9488">
                      <animateMotion path="M 360 187 C 375 187, 375 287, 385 287" dur="2.2s" repeatCount="indefinite" stroke="#34D399" />
                    </circle>
                    <circle r="8" fill="#14B8A6" opacity="0.4">
                      <animateMotion path="M 360 187 C 375 187, 375 287, 385 287" dur="2.2s" repeatCount="indefinite" />
                    </circle>
                  </g>

                  {/* Warehouse Node */}
                  <g transform="translate(40, 75)">
                    <rect x="0" y="0" width="135" height="85" rx="14" fill={isDarkMode ? "#0F172A" : "#FFFFFF"} stroke="#2563EB" strokeWidth="2" />
                    <path d="M 0 14 C 0 6.268 6.268 0 14 0 H 121 C 128.732 0 135 6.268 135 14 V 24 H 0 V 14 Z" fill="#2563EB" />
                    <text x="67.5" y="16" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="800" fill="#FFFFFF" textAnchor="middle">DISTRICT DDW HUB</text>
                    <text x="67.5" y="48" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="800" fill={isDarkMode ? "#FFFFFF" : "#0F172A"} textAnchor="middle">Jaipur Central</text>
                    <text x="67.5" y="66" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Stock: 148,000 Units</text>
                  </g>

                  {/* Carrier Vehicle Node */}
                  <g transform="translate(220, 150)">
                    <rect x="0" y="0" width="140" height="75" rx="14" fill={isDarkMode ? "#0F172A" : "#FFFFFF"} stroke="#059669" strokeWidth="2" />
                    <path d="M 0 14 C 0 6.268 6.268 0 14 0 H 126 C 133.732 0 140 6.268 140 14 V 24 H 0 V 14 Z" fill="#059669" />
                    <text x="70" y="16" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="800" fill="#FFFFFF" textAnchor="middle">VAN RJ-14-CC-1092</text>
                    <text x="70" y="44" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="800" fill={isDarkMode ? "#FFFFFF" : "#0F172A"} textAnchor="middle">Temp: 3.8°C (Compliant)</text>
                    <text x="70" y="61" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">● GPS Live Telematics</text>
                  </g>

                  {/* PHC Destination Node */}
                  <g transform="translate(385, 245)">
                    <rect x="0" y="0" width="135" height="85" rx="14" fill={isDarkMode ? "#0F172A" : "#FFFFFF"} stroke="#0D9488" strokeWidth="2" />
                    <path d="M 0 14 C 0 6.268 6.268 0 14 0 H 121 C 128.732 0 135 6.268 135 14 V 24 H 0 V 14 Z" fill="#0D9488" />
                    <text x="67.5" y="16" fontFamily="Inter, sans-serif" fontSize="9.5" fontWeight="800" fill="#FFFFFF" textAnchor="middle">RURAL PHC CENTER</text>
                    <text x="67.5" y="48" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="800" fill={isDarkMode ? "#FFFFFF" : "#0F172A"} textAnchor="middle">PHC Kalyanpur</text>
                    <text x="67.5" y="66" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Status: Handover Ready</text>
                  </g>
                </svg>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2.5 HONOURABLE STATE LEADERSHIP & GOVERNANCE */}
      <section style={{
        backgroundColor: isDarkMode ? "#0B192C" : "#F8FAFC",
        padding: "60px 0 70px 0",
        borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
        borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0"
      }}>
        <div style={{ maxWidth: "100%", width: "100%", padding: "0 40px" }}>
          
          <div style={{ textAlign: "center", marginBottom: "44px" }}>
            <span style={{
              backgroundColor: isDarkMode ? "rgba(37, 99, 235, 0.15)" : "#EFF6FF",
              color: isDarkMode ? "#60A5FA" : "#2563EB",
              border: isDarkMode ? "1px solid rgba(37, 99, 235, 0.3)" : "1px solid #BFDBFE",
              padding: "7px 22px",
              borderRadius: "30px",
              fontSize: "14px",
              fontWeight: "700",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px"
            }}>
              Leadership & State Governance
            </span>
            <h2 style={{ fontSize: "38px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", marginTop: "14px", letterSpacing: "-0.6px" }}>
              Honourable State Leadership Guiding Healthcare Integrity
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", width: "100%" }}>
            
            {[
              {
                name: "Shri Narendra Modi",
                role: "Hon'ble Prime Minister of India",
                dept: "Government of India",
                image: "/ChatGPT Image Jul 29, 2026, 02_02_34 PM.png",
                initials: "PM",
                color: isDarkMode ? "#60A5FA" : "#2563EB"
              },
              {
                name: "Shri Bhajan Lal Sharma",
                role: "Hon'ble Chief Minister, Govt. of Rajasthan",
                dept: "State Governance",
                image: "/ChatGPT Image Jul 29, 2026, 02_04_44 PM.png",
                initials: "CM",
                color: isDarkMode ? "#F59E0B" : "#D97706"
              },
              {
                name: "Shri Jagat Prakash Nadda",
                role: "Hon'ble Union Minister of Health & Family Welfare",
                dept: "Ministry of Health",
                image: "/ChatGPT Image Jul 29, 2026, 02_08_48 PM.png",
                initials: "HM",
                color: isDarkMode ? "#34D399" : "#059669"
              },
              {
                name: "Shri Gajendra Singh Khimsar",
                role: "Hon'ble Minister for Medical & Health Services, Raj.",
                dept: "Dept. of Medical & Health",
                image: "/ChatGPT Image Jul 29, 2026, 02_16_57 PM.png",
                initials: "RM",
                color: isDarkMode ? "#C084FC" : "#7C3AED"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.75)" : "#FFFFFF",
                  borderRadius: "22px",
                  padding: "24px 20px",
                  boxShadow: isDarkMode ? "0 10px 30px rgba(0, 0, 0, 0.3)" : "0 10px 30px rgba(15, 23, 42, 0.05)",
                  border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(226, 232, 240, 0.8)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  position: "relative",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.borderColor = item.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(226, 232, 240, 0.8)";
                }}
              >
                <div style={{
                  width: "115px",
                  height: "115px",
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${item.color}25 0%, ${item.color}40 100%)`,
                  border: `4px solid ${item.color}`,
                  overflow: "hidden",
                  marginBottom: "16px",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <div style={{ fontSize: "30px", fontWeight: "900", color: item.color }}>
                    {item.initials}
                  </div>

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="eager"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top center"
                    }}
                    onError={(e) => {
                      if (e.target.getAttribute('data-tried-fallback') === '1') {
                        e.target.style.display = 'none';
                        return;
                      }
                      e.target.setAttribute('data-tried-fallback', '1');
                      if (item.name.includes("Modi")) {
                        e.target.src = "https://upload.wikimedia.org/wikipedia/commons/c/c4/PM_Modi_2023.jpg";
                      } else if (item.name.includes("Bhajan")) {
                        e.target.src = "https://upload.wikimedia.org/wikipedia/commons/4/4b/Bhajan_Lal_Sharma_portrait.jpg";
                      } else if (item.name.includes("Nadda")) {
                        e.target.src = "https://upload.wikimedia.org/wikipedia/commons/d/d5/Jagat_Prakash_Nadda_%28cropped%29.jpg";
                      } else {
                        e.target.src = "https://upload.wikimedia.org/wikipedia/commons/8/87/Gajendra_Singh_Khimsar.jpg";
                      }
                    }}
                  />
                </div>

                <div style={{ fontSize: "11px", fontWeight: "800", color: item.color, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "6px" }}>
                  {item.dept}
                </div>

                <h3 style={{ fontSize: "17.5px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: "0 0 6px 0" }}>
                  {item.name}
                </h3>

                <p style={{ fontSize: "12.5px", fontWeight: "600", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0 }}>
                  {item.role}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 3. STATISTICS SECTION */}
      <section style={{
        backgroundColor: isDarkMode ? "#06152B" : "#FFFFFF",
        padding: "60px 0",
        borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
        borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0"
      }}>
        <div style={{ maxWidth: "100%", width: "100%", padding: "0 40px" }}>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "16px" }}>
            {statisticsData.map((stat, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.75)" : "#F8FAFC",
                  borderRadius: "20px",
                  padding: "20px 16px",
                  border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.1)" : "1.5px solid #E2E8F0",
                  textAlign: "center",
                  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
                  e.currentTarget.style.borderColor = stat.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.borderColor = isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#E2E8F0";
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#FFFFFF",
                  border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 10px auto"
                }}>
                  <Icon name={stat.icon} style={{ color: stat.color, width: "18px", height: "18px" }} />
                </div>
                <div style={{ fontSize: "22px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A" }}>
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    isFormatted={stat.isFormatted}
                  />
                </div>
                <div style={{ fontSize: "12px", fontWeight: "700", color: isDarkMode ? "#CBD5E1" : "#334155", marginTop: "2px" }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: "10.5px", color: isDarkMode ? "#94A3B8" : "#64748B", marginTop: "2px" }}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. WHY CHOOSE US - FULL WIDTH EXECUTIVE 3-COLUMN LAYOUT */}
      <section style={{
        padding: "60px 0",
        background: isDarkMode
          ? "radial-gradient(120% 100% at 50% 0%, #0B192C 0%, #06152B 70%, #030C1B 100%)"
          : "radial-gradient(120% 100% at 50% 0%, #F8FAFC 0%, #F1F5F9 50%, #FFFFFF 100%)",
        borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
        borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ maxWidth: "100%", width: "100%", padding: "0 40px" }}>
          
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span style={{
              backgroundColor: isDarkMode ? "rgba(37, 99, 235, 0.15)" : "#EFF6FF",
              color: isDarkMode ? "#60A5FA" : "#2563EB",
              border: isDarkMode ? "1px solid rgba(37, 99, 235, 0.3)" : "1px solid #BFDBFE",
              padding: "6px 18px",
              borderRadius: "30px",
              fontSize: "12.5px",
              fontWeight: "800",
              letterSpacing: "0.3px"
            }}>
              💎 Government-Grade Logistics Excellence
            </span>
            <h2 style={{
              fontSize: "32px",
              fontWeight: "900",
              color: isDarkMode ? "#FFFFFF" : "#0F172A",
              marginTop: "12px",
              letterSpacing: "-0.7px",
              marginBottom: "8px"
            }}>
              Why Choose SwasthSetu Portal
            </h2>
            <p style={{ fontSize: "15px", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0 }}>
              Empowering healthcare distribution across Rajasthan with AI forecasting, real-time telematics, and zero-wastage FEFO tracking.
            </p>
          </div>

          {/* FULL WIDTH 3-COLUMN GRID LAYOUT */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 420px 1fr",
            gap: "28px",
            alignItems: "center",
            maxWidth: "1350px",
            margin: "0 auto"
          }}>
            
            {/* LEFT COLUMN: 3 INTERACTIVE FEATURE CARDS */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                {
                  id: 0,
                  title: "Rapid Dispatch SLA",
                  badge: "< 24h Delivery",
                  desc: "Medicine delivery SLA under 24 hours across all 33 district warehouses.",
                  icon: "truck",
                  color: isDarkMode ? "#60A5FA" : "#2563EB",
                  bgColor: isDarkMode ? "rgba(37, 99, 235, 0.2)" : "#EFF6FF"
                },
                {
                  id: 1,
                  title: "Full Stock Visibility",
                  badge: "99.8% Audit",
                  desc: "Real-time digital stock ledger connecting RMSCL depots to 2,450+ PHCs.",
                  icon: "database",
                  color: isDarkMode ? "#2DD4BF" : "#0D9488",
                  bgColor: isDarkMode ? "rgba(45, 212, 191, 0.2)" : "#CCFBF1"
                },
                {
                  id: 2,
                  title: "AI Demand Forecasting",
                  badge: "90-Day ML Lead",
                  desc: "Machine learning predicting monsoon disease demand 90 days in advance.",
                  icon: "cpu",
                  color: isDarkMode ? "#C084FC" : "#7C3AED",
                  bgColor: isDarkMode ? "rgba(192, 132, 252, 0.2)" : "#F5F3FF"
                }
              ].map((card) => {
                const isActive = activeWhyNode === card.id;
                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveWhyNode(card.id)}
                    onMouseEnter={() => setActiveWhyNode(card.id)}
                    style={{
                      backgroundColor: isActive
                        ? (isDarkMode ? "rgba(30, 41, 59, 0.9)" : "#FFFFFF")
                        : (isDarkMode ? "rgba(15, 23, 42, 0.65)" : "rgba(255, 255, 255, 0.7)"),
                      borderRadius: "16px",
                      padding: "14px 18px",
                      border: isActive ? `2px solid ${card.color}` : (isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #E2E8F0"),
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform: isActive ? "translateX(6px)" : "translateX(0)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{
                          width: "34px",
                          height: "34px",
                          borderRadius: "9px",
                          backgroundColor: card.bgColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: card.color
                        }}>
                          <Icon name={card.icon} style={{ width: "18px", height: "18px" }} />
                        </div>
                        <h4 style={{ fontSize: "15px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>
                          {card.title}
                        </h4>
                      </div>
                      <span style={{
                        backgroundColor: card.bgColor,
                        color: card.color,
                        padding: "2px 8px",
                        borderRadius: "10px",
                        fontSize: "10.5px",
                        fontWeight: "800"
                      }}>
                        {card.badge}
                      </span>
                    </div>
                    <p style={{ fontSize: "12px", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0, lineHeight: "1.4" }}>
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CENTER COLUMN: CIRCULAR ORBIT WIDGET */}
            <div style={{
              position: "relative",
              width: "420px",
              height: "420px",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              
              {/* CONTINUOUSLY ROTATING SATELLITE ORBIT CONTAINER */}
              <div style={{
                position: "absolute",
                width: "320px",
                height: "320px",
                borderRadius: "50%",
                animation: "spinOrbit 28s linear infinite",
                transformOrigin: "center center"
              }}>
                {/* Dashed Circular Orbit Ring */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  border: isDarkMode ? "2px dashed rgba(255, 255, 255, 0.2)" : "2px dashed #CBD5E1"
                }} />

                {/* 6 ORBIT NODES POSITIONED ALONG THE ROTATING CIRCLE */}
                {[
                  { index: 0, angle: -90, icon: 'truck', color: isDarkMode ? '#60A5FA' : '#2563EB' },
                  { index: 1, angle: -30, icon: 'database', color: isDarkMode ? '#2DD4BF' : '#0D9488' },
                  { index: 2, angle: 30, icon: 'cpu', color: isDarkMode ? '#C084FC' : '#7C3AED' },
                  { index: 3, angle: 90, icon: 'shield-check', color: isDarkMode ? '#34D399' : '#059669' },
                  { index: 4, angle: 150, icon: 'activity', color: isDarkMode ? '#F59E0B' : '#D97706' },
                  { index: 5, angle: 210, icon: 'wifi-off', color: isDarkMode ? '#F87171' : '#E11D48' }
                ].map((node) => {
                  const isActive = activeWhyNode === node.index;
                  const rad = (node.angle * Math.PI) / 180;
                  const radius = 160; // 320px circle radius
                  const x = 160 + radius * Math.cos(rad);
                  const y = 160 + radius * Math.sin(rad);

                  return (
                    <div
                      key={node.index}
                      onClick={() => setActiveWhyNode(node.index)}
                      onMouseEnter={() => setActiveWhyNode(node.index)}
                      style={{
                        position: "absolute",
                        top: `${y}px`,
                        left: `${x}px`,
                        transform: "translate(-50%, -50%)",
                        width: isActive ? "56px" : "46px",
                        height: isActive ? "56px" : "46px",
                        borderRadius: "50%",
                        backgroundColor: isActive ? node.color : (isDarkMode ? "#0F172A" : "#FFFFFF"),
                        border: isActive ? `3px solid #FFFFFF` : `2px solid ${node.color}`,
                        color: isActive ? "#FFFFFF" : node.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        zIndex: 20,
                        boxShadow: isActive 
                          ? `0 0 24px ${node.color}`
                          : (isDarkMode ? "0 4px 12px rgba(0, 0, 0, 0.4)" : "0 4px 12px rgba(0, 0, 0, 0.08)"),
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                      }}
                    >
                      {/* Counter-rotate inner icon so it stays upright while orbit spins */}
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        animation: "counterSpinOrbit 28s linear infinite"
                      }}>
                        <Icon
                          name={node.icon}
                          style={{
                            width: isActive ? "22px" : "18px",
                            height: isActive ? "22px" : "18px",
                            color: isActive ? "#FFFFFF" : node.color,
                            transition: "all 0.3s ease"
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CENTER DETAILS CARD */}
              <div style={{
                position: "absolute",
                width: "235px",
                height: "235px",
                borderRadius: "50%",
                backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
                border: `2px solid ${[
                  '#60A5FA', '#2DD4BF', '#C084FC', '#34D399', '#F59E0B', '#F87171'
                ][activeWhyNode]}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px 16px",
                textAlign: "center",
                zIndex: 30,
                boxShadow: isDarkMode ? "0 15px 35px rgba(0, 0, 0, 0.5)" : "0 10px 30px rgba(0, 0, 0, 0.08)",
                transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)"
              }}>
                
                {/* Pillar Category Badge */}
                <span style={{
                  backgroundColor: [
                    'rgba(96, 165, 250, 0.2)', 'rgba(45, 212, 191, 0.2)', 'rgba(192, 132, 252, 0.2)',
                    'rgba(52, 211, 153, 0.2)', 'rgba(245, 158, 11, 0.2)', 'rgba(248, 113, 113, 0.2)'
                  ][activeWhyNode],
                  color: [
                    '#60A5FA', '#2DD4BF', '#C084FC', '#34D399', '#FBBF24', '#F87171'
                  ][activeWhyNode],
                  padding: "3px 10px",
                  borderRadius: "12px",
                  fontSize: "10px",
                  fontWeight: "800",
                  letterSpacing: "0.3px",
                  marginBottom: "6px",
                  textTransform: "uppercase"
                }}>
                  {[
                    '⚡ SLA DISPATCH',
                    '👁️ REAL-TIME AUDIT',
                    '🧠 ML FORECASTING',
                    '🛡️ FEFO SAFEGUARD',
                    '🌡️ COLD-CHAIN TELEMATICS',
                    '📶 OFFLINE SYNC'
                  ][activeWhyNode]}
                </span>

                {/* Title */}
                <h3 style={{
                  fontSize: "16px",
                  fontWeight: "900",
                  color: isDarkMode ? "#FFFFFF" : "#0F172A",
                  marginBottom: "4px",
                  lineHeight: "1.2"
                }}>
                  {[
                    'Rapid Dispatch SLA',
                    'Full Stock Visibility',
                    'AI Demand Forecasting',
                    'Zero-Wastage FEFO Audit',
                    'Cold-Chain Telematics',
                    'Offline-First Reliability'
                  ][activeWhyNode]}
                </h3>

                {/* Description */}
                <p style={{
                  fontSize: "11px",
                  color: isDarkMode ? "#CBD5E1" : "#475569",
                  lineHeight: "1.35",
                  margin: 0,
                  fontWeight: "500",
                  maxWidth: "190px"
                }}>
                  {[
                    'SLA reduced under 24 hrs for 33 District Warehouses.',
                    'Live stock tracking from RMSCL to 2,450+ PHCs.',
                    'Predicting disease demand spikes 90 days ahead.',
                    'Near-expiry stock automatically rerouted.',
                    'Real-time 2°C–8°C thermal & GPS telemetry.',
                    'Seamless offline transactions sync when online.'
                  ][activeWhyNode]}
                </p>

                {/* Key Metric Pill */}
                <div style={{
                  marginTop: "8px",
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#F8FAFC",
                  border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #E2E8F0",
                  padding: "3px 10px",
                  borderRadius: "10px",
                  fontSize: "10.5px",
                  fontWeight: "800",
                  color: isDarkMode ? "#FFFFFF" : "#0F172A"
                }}>
                  {[
                    '⚡ SLA: < 24 Hours',
                    '📊 99.8% Digital Audit',
                    '🤖 90-Day ML Lead',
                    '🛡️ 0% Expiration Waste',
                    '🌡️ 2°C–8°C Monitored',
                    '📶 100% Offline Active'
                  ][activeWhyNode]}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: 3 INTERACTIVE FEATURE CARDS */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                {
                  id: 3,
                  title: "Zero-Wastage FEFO Audit",
                  badge: "0% Expiry Waste",
                  desc: "Automated transfer of near-expiry batches to high-demand PHCs.",
                  icon: "shield-check",
                  color: isDarkMode ? "#34D399" : "#059669",
                  bgColor: isDarkMode ? "rgba(52, 211, 153, 0.2)" : "#ECFDF5"
                },
                {
                  id: 4,
                  title: "Cold-Chain Telematics",
                  badge: "2°C–8°C Sensors",
                  desc: "Live thermal sensor & GPS telemetry tracking for vaccine consignments.",
                  icon: "activity",
                  color: isDarkMode ? "#F59E0B" : "#D97706",
                  bgColor: isDarkMode ? "rgba(245, 158, 11, 0.2)" : "#FFFBEB"
                },
                {
                  id: 5,
                  title: "Offline-First Reliability",
                  badge: "100% Offline",
                  desc: "Offline sync engine allowing remote PHCs to record transactions seamlessly.",
                  icon: "wifi-off",
                  color: isDarkMode ? "#F87171" : "#E11D48",
                  bgColor: isDarkMode ? "rgba(248, 113, 113, 0.2)" : "#FFE4E6"
                }
              ].map((card) => {
                const isActive = activeWhyNode === card.id;
                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveWhyNode(card.id)}
                    onMouseEnter={() => setActiveWhyNode(card.id)}
                    style={{
                      backgroundColor: isActive
                        ? (isDarkMode ? "rgba(30, 41, 59, 0.9)" : "#FFFFFF")
                        : (isDarkMode ? "rgba(15, 23, 42, 0.65)" : "rgba(255, 255, 255, 0.7)"),
                      borderRadius: "16px",
                      padding: "14px 18px",
                      border: isActive ? `2px solid ${card.color}` : (isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #E2E8F0"),
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform: isActive ? "translateX(-6px)" : "translateX(0)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{
                          width: "34px",
                          height: "34px",
                          borderRadius: "9px",
                          backgroundColor: card.bgColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: card.color
                        }}>
                          <Icon name={card.icon} style={{ width: "18px", height: "18px" }} />
                        </div>
                        <h4 style={{ fontSize: "15px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>
                          {card.title}
                        </h4>
                      </div>
                      <span style={{
                        backgroundColor: card.bgColor,
                        color: card.color,
                        padding: "2px 8px",
                        borderRadius: "10px",
                        fontSize: "10.5px",
                        fontWeight: "800"
                      }}>
                        {card.badge}
                      </span>
                    </div>
                    <p style={{ fontSize: "12px", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0, lineHeight: "1.4" }}>
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 9.5 OUR IMPORTANT GOVERNMENT LINKS - INFINITE MOVING TICKER */}
      <section style={{
        backgroundColor: isDarkMode ? "#0B192C" : "#F3F6FB",
        padding: "40px 0",
        borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
        borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0",
        position: "relative",
        overflow: "hidden"
      }}>
        <style>{`
          @keyframes govTickerScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .gov-ticker-track:hover {
            animation-play-state: paused !important;
          }
        `}</style>

        <div style={{ maxWidth: "100%", width: "100%" }}>
          
          <div style={{ textAlign: "center", marginBottom: "24px", padding: "0 40px" }}>
            <h3 style={{
              fontSize: "24px",
              fontWeight: "700",
              color: isDarkMode ? "#60A5FA" : "#1E3A8A",
              margin: 0,
              letterSpacing: "-0.3px"
            }}>
              Our Important Links
            </h3>
          </div>

          {/* INFINITE SCROLLING TICKER CONTAINER */}
          <div style={{
            position: "relative",
            width: "100%",
            overflow: "hidden",
            padding: "8px 0"
          }}>
            
            {/* Left & Right Smooth Fade Gradients */}
            <div style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: "100px",
              background: `linear-gradient(to right, ${isDarkMode ? "#0B192C" : "#F3F6FB"} 0%, transparent 100%)`,
              zIndex: 10,
              pointerEvents: "none"
            }} />
            <div style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              right: 0,
              width: "100px",
              background: `linear-gradient(to left, ${isDarkMode ? "#0B192C" : "#F3F6FB"} 0%, transparent 100%)`,
              zIndex: 10,
              pointerEvents: "none"
            }} />

            {/* Moving Track */}
            <div
              className="gov-ticker-track"
              style={{
                display: "flex",
                gap: "20px",
                width: "max-content",
                animation: "govTickerScroll 28s linear infinite"
              }}
            >
              {[1, 2].map((loop) => (
                <React.Fragment key={loop}>
                  {/* 1. Digital India */}
                  <div
                    onClick={() => triggerToast("Digital India", "Redirecting to official Digital India portal.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <svg width="28" height="36" viewBox="0 0 30 40" fill="none">
                        <path d="M5 25 C10 10, 20 10, 25 22 C22 35, 12 35, 5 25 Z" fill="#FF9933" />
                        <path d="M8 26 C12 16, 18 16, 22 25 C19 32, 13 32, 8 26 Z" fill="#FFFFFF" />
                        <circle cx="15" cy="22" r="2.5" fill="#000080" />
                        <path d="M12 28 C15 22, 22 22, 25 32 C20 38, 15 38, 12 28 Z" fill="#138808" />
                        <circle cx="15" cy="7" r="3.5" fill="#00A8E8" />
                      </svg>
                      <div style={{ textAlign: "left" }}>
                        <div style={{ fontSize: "14px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F2942", lineHeight: "1.1" }}>Digital India</div>
                        <div style={{ fontSize: "8px", color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600", marginTop: "2px" }}>Power To Empower</div>
                      </div>
                    </div>
                  </div>

                  {/* 2. PM GatiShakti */}
                  <div
                    onClick={() => triggerToast("PM GatiShakti", "Redirecting to PM GatiShakti National Master Plan portal.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "14px", fontWeight: "900", lineHeight: "1" }}>
                        <span style={{ color: isDarkMode ? "#60A5FA" : "#1D4ED8" }}>PM, </span>
                        <span style={{ color: isDarkMode ? "#93C5FD" : "#1E3A8A" }}>Gati</span>
                        <span style={{ color: "#EA580C" }}>Shakti</span>
                      </div>
                      <div style={{ fontSize: "7.5px", color: isDarkMode ? "#94A3B8" : "#475569", fontWeight: "600", marginTop: "3px", lineHeight: "1.2" }}>
                        National Master Plan for<br />Multi-Modal Connectivity
                      </div>
                    </div>
                  </div>

                  {/* 3. MyGov */}
                  <div
                    onClick={() => triggerToast("MyGov", "Redirecting to MyGov (मेरी सरकार) portal.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "17px", fontWeight: "900", lineHeight: "1" }}>
                        <span style={{ color: isDarkMode ? "#34D399" : "#10B981" }}>my</span>
                        <span style={{ color: "#F97316", textTransform: "uppercase" }}>GOV</span>
                      </div>
                      <div style={{ fontSize: "11.5px", color: isDarkMode ? "#60A5FA" : "#3B82F6", fontWeight: "700", marginTop: "3px" }}>
                        मेरी सरकार
                      </div>
                    </div>
                  </div>

                  {/* 4. Data.gov.in */}
                  <div
                    onClick={() => triggerToast("data.gov.in", "Redirecting to Open Government Data Platform India.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "15px", fontWeight: "900", color: isDarkMode ? "#60A5FA" : "#1E3A8A", lineHeight: "1" }}>
                        data.gov<span style={{ backgroundColor: "#F97316", color: "#FFFFFF", padding: "1px 6px", borderRadius: "10px", marginLeft: "2px", fontSize: "11px" }}>in</span>
                      </div>
                      <div style={{ fontSize: "8px", color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600", marginTop: "4px" }}>
                        Open Government Data (OGD) Platform India
                      </div>
                    </div>
                  </div>

                  {/* 5. India.gov.in */}
                  <div
                    onClick={() => triggerToast("india.gov.in", "Redirecting to National Portal of India.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "16px", fontWeight: "900", color: isDarkMode ? "#C084FC" : "#9333EA", lineHeight: "1" }}>
                        india<span style={{ color: isDarkMode ? "#E9D5FF" : "#7E22CE" }}>.gov.in</span>
                      </div>
                      <div style={{ fontSize: "8.5px", color: isDarkMode ? "#94A3B8" : "#64748B", fontWeight: "600", marginTop: "3px" }}>
                        the national portal of india
                      </div>
                    </div>
                  </div>

                  {/* 6. Make In India */}
                  <div
                    onClick={() => triggerToast("Make in India", "Redirecting to Make in India initiative portal.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <svg width="34" height="24" viewBox="0 0 40 28" fill={isDarkMode ? "#F8FAFC" : "#1E293B"}>
                        <path d="M2 14 Q 8 6, 16 10 Q 24 4, 34 10 Q 38 14, 36 20 Q 28 26, 18 24 Q 8 26, 2 14 Z" opacity="0.9" />
                        <circle cx="10" cy="14" r="3" fill={isDarkMode ? "#0B192C" : "#FFFFFF"} />
                        <circle cx="20" cy="14" r="3" fill={isDarkMode ? "#0B192C" : "#FFFFFF"} />
                        <circle cx="30" cy="14" r="3" fill={isDarkMode ? "#0B192C" : "#FFFFFF"} />
                      </svg>
                      <div style={{ fontSize: "12px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", textTransform: "uppercase", letterSpacing: "0.2px" }}>
                        Make In India
                      </div>
                    </div>
                  </div>

                  {/* 7. Ministry of Ayush */}
                  <div
                    onClick={() => triggerToast("Ministry of Ayush", "Redirecting to Ministry of Ayush portal.", "info")}
                    style={{
                      backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#FFFFFF",
                      borderRadius: "14px",
                      padding: "12px 24px",
                      border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #E2E8F0",
                      boxShadow: isDarkMode ? "0 4px 14px rgba(0, 0, 0, 0.3)" : "0 4px 14px rgba(0, 0, 0, 0.05)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "76px",
                      minWidth: "210px",
                      cursor: "pointer",
                      transition: "all 0.25s ease"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ fontSize: "18px" }}>🏛️</div>
                      <div style={{ textAlign: "left" }}>
                        <div style={{ fontSize: "11px", fontWeight: "900", color: "#F97316" }}>आयुष मंत्रालय</div>
                        <div style={{ fontSize: "9.5px", fontWeight: "800", color: isDarkMode ? "#FDBA74" : "#EA580C" }}>Ministry of Ayush</div>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 10. ULTRA-PREMIUM GOVERNMENT FOOTER */}
      <Footer
        isDarkMode={isDarkMode}
        onBackToHome={() => handleSmoothScroll(null, 'hero')}
        onAboutClick={onAboutClick}
        onActsClick={onActsClick}
        onContactClick={onContactClick}
        onUserManualClick={onUserManualClick}
        triggerToast={triggerToast}
      />

      {/* 8. ACTS & RULES MODAL */}
      {showActsModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          backgroundColor: isDarkMode ? "rgba(3, 12, 27, 0.85)" : "rgba(15, 23, 42, 0.65)",
          backdropFilter: "blur(12px)",
          zIndex: 2000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }} onClick={() => setShowActsModal(false)}>
          <div style={{
            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
            borderRadius: "24px",
            maxWidth: "680px",
            width: "100%",
            padding: "32px",
            boxShadow: isDarkMode ? "0 25px 60px -15px rgba(0, 0, 0, 0.7)" : "0 25px 60px -15px rgba(0, 0, 0, 0.3)",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #E2E8F0",
            position: "relative"
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ backgroundColor: isDarkMode ? "rgba(37, 99, 235, 0.2)" : "#EFF6FF", padding: "10px", borderRadius: "16px", border: isDarkMode ? "1px solid rgba(37, 99, 235, 0.4)" : "1px solid #DBEAFE" }}>
                  <Icon name="file-text" style={{ width: "24px", height: "24px", color: isDarkMode ? "#60A5FA" : "#2563EB" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "20px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>Government Acts, Rules & Directives</h3>
                  <p style={{ fontSize: "12.5px", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0, fontWeight: "600" }}>Govt. of Rajasthan • Department of Medical, Health & Family Welfare</p>
                </div>
              </div>
              <button
                onClick={() => setShowActsModal(false)}
                style={{ backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#F1F5F9", border: "none", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Icon name="x" style={{ width: "16px", height: "16px", color: isDarkMode ? "#CBD5E1" : "#64748B" }} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxHeight: "400px", overflowY: "auto", paddingRight: "4px" }}>
              {[
                { title: "RMSCL Procurement & Rate Contract Rules 2026", desc: "Statutory rules governing transparent essential drug tenders, batch lab testing, and supplier SLA enforcement across Rajasthan.", tag: "Gazette Notification", icon: "shield-check", color: isDarkMode ? "#60A5FA" : "#2563EB" },
                { title: "Drugs & Cosmetics Act 1940 - FEFO Standard", desc: "Mandatory First-Expiry-First-Out warehousing mandate prohibiting distribution of drugs within 90 days of expiration.", tag: "Central Act", icon: "box", color: isDarkMode ? "#34D399" : "#059669" },
                { title: "National Free Drug Service Initiative (NFDSI)", desc: "Operational directives providing 100% free essential medicines and surgical items to all PHCs, CHCs, and District Hospitals.", tag: "State Policy", icon: "award", color: isDarkMode ? "#C084FC" : "#7C3AED" },
                { title: "Cold-Chain Telematics Regulations 2026", desc: "Mandatory IoT temperature telemetry (2°C to 8°C) logging for all vaccine transport vehicles operating in last-mile routes.", tag: "Compliance", icon: "cpu", color: isDarkMode ? "#F59E0B" : "#D97706" }
              ].map((rule, idx) => (
                <div key={idx} style={{ backgroundColor: isDarkMode ? "rgba(30, 41, 59, 0.7)" : "#F8FAFC", padding: "16px", borderRadius: "16px", border: isDarkMode ? "1.5px solid rgba(255, 255, 255, 0.1)" : "1.5px solid #E2E8F0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <span style={{ fontSize: "10.5px", fontWeight: "900", color: rule.color, backgroundColor: isDarkMode ? "rgba(15, 23, 42, 0.8)" : "#FFFFFF", padding: "3px 10px", borderRadius: "12px", border: `1px solid ${rule.color}40` }}>
                      {rule.tag}
                    </span>
                    <button
                      onClick={() => triggerToast("Acts & Rules", `Downloading PDF: ${rule.title}...`, "success")}
                      style={{ backgroundColor: "transparent", border: "none", color: isDarkMode ? "#60A5FA" : "#2563EB", fontSize: "12px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                    >
                      <Icon name="download" style={{ width: "13px", height: "13px" }} /> PDF
                    </button>
                  </div>
                  <div style={{ fontSize: "14.5px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A", marginBottom: "4px" }}>{rule.title}</div>
                  <div style={{ fontSize: "12.5px", color: isDarkMode ? "#CBD5E1" : "#475569", lineHeight: "1.5" }}>{rule.desc}</div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #E2E8F0", marginTop: "20px", paddingTop: "16px", display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowActsModal(false)}
                style={{ backgroundColor: "#2563EB", color: "#FFFFFF", border: "none", padding: "9px 22px", borderRadius: "16px", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 9. HELP (USER MANUAL) MODAL */}
      {showHelpModal && (
        <div style={{
          position: "fixed",
          inset: 0,
          backgroundColor: isDarkMode ? "rgba(3, 12, 27, 0.85)" : "rgba(15, 23, 42, 0.65)",
          backdropFilter: "blur(12px)",
          zIndex: 2000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }} onClick={() => setShowHelpModal(false)}>
          <div style={{
            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
            borderRadius: "24px",
            maxWidth: "680px",
            width: "100%",
            padding: "32px",
            boxShadow: isDarkMode ? "0 25px 60px -15px rgba(0, 0, 0, 0.7)" : "0 25px 60px -15px rgba(0, 0, 0, 0.3)",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #E2E8F0",
            position: "relative"
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ backgroundColor: isDarkMode ? "rgba(16, 185, 129, 0.2)" : "#ECFDF5", padding: "10px", borderRadius: "16px", border: isDarkMode ? "1px solid rgba(16, 185, 129, 0.4)" : "1px solid #A7F3D0" }}>
                  <Icon name="book-open" style={{ width: "24px", height: "24px", color: isDarkMode ? "#34D399" : "#059669" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "20px", fontWeight: "900", color: isDarkMode ? "#FFFFFF" : "#0F172A", margin: 0 }}>SwasthSetu User Manual & SOP</h3>
                  <p style={{ fontSize: "12.5px", color: isDarkMode ? "#94A3B8" : "#64748B", margin: 0, fontWeight: "600" }}>System User Guide v2.4 • RMSCL Healthcare Portal</p>
                </div>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                style={{ backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#F1F5F9", border: "none", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Icon name="x" style={{ width: "16px", height: "16px", color: isDarkMode ? "#CBD5E1" : "#64748B" }} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
              <div style={{ backgroundColor: isDarkMode ? "rgba(13, 148, 136, 0.15)" : "#F0FDFA", padding: "18px", borderRadius: "18px", border: isDarkMode ? "1.5px solid rgba(13, 148, 136, 0.3)" : "1.5px solid #CCFBF1" }}>
                <div style={{ fontSize: "14px", fontWeight: "800", color: isDarkMode ? "#2DD4BF" : "#0F766E", marginBottom: "6px" }}>📖 Official User Guide (PDF)</div>
                <div style={{ fontSize: "12px", color: isDarkMode ? "#CBD5E1" : "#334155", lineHeight: "1.5", marginBottom: "12px" }}>
                  Complete 48-page manual covering indent creation, QR Proof-of-Delivery scanning, and FEFO stock redistribution.
                </div>
                <button
                  onClick={() => triggerToast("User Manual", "Downloading SwasthSetu_User_Manual_v2.4.pdf...", "success")}
                  style={{ backgroundColor: "#0D9488", color: "#FFFFFF", border: "none", padding: "8px 16px", borderRadius: "12px", fontSize: "12px", fontWeight: "700", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  <Icon name="download" style={{ width: "14px", height: "14px" }} /> Download Guide PDF
                </button>
              </div>

              <div style={{ backgroundColor: isDarkMode ? "rgba(37, 99, 235, 0.15)" : "#EFF6FF", padding: "18px", borderRadius: "18px", border: isDarkMode ? "1.5px solid rgba(37, 99, 235, 0.3)" : "1.5px solid #BFDBFE" }}>
                <div style={{ fontSize: "14px", fontWeight: "800", color: isDarkMode ? "#60A5FA" : "#1E40AF", marginBottom: "6px" }}>🎥 Interactive Video Tutorial</div>
                <div style={{ fontSize: "12px", color: isDarkMode ? "#CBD5E1" : "#334155", lineHeight: "1.5", marginBottom: "12px" }}>
                  Quick 4-minute video walk-through demonstrating live telematics tracking and PHC offline synchronization.
                </div>
                <button
                  onClick={() => triggerToast("Video Tutorial", "Opening interactive training portal video...", "info")}
                  style={{ backgroundColor: "#2563EB", color: "#FFFFFF", border: "none", padding: "8px 16px", borderRadius: "12px", fontSize: "12px", fontWeight: "700", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}
                >
                  <Icon name="external-link" style={{ width: "14px", height: "14px" }} /> Watch Video SOP
                </button>
              </div>
            </div>

            <div style={{ backgroundColor: isDarkMode ? "rgba(30, 41, 59, 0.8)" : "#F8FAFC", padding: "14px 18px", borderRadius: "16px", border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Icon name="phone" style={{ width: "18px", height: "18px", color: isDarkMode ? "#60A5FA" : "#2563EB" }} />
                <div>
                  <div style={{ fontSize: "12px", fontWeight: "800", color: isDarkMode ? "#FFFFFF" : "#0F172A" }}>24/7 Logistics Help Desk</div>
                  <div style={{ fontSize: "11px", color: isDarkMode ? "#94A3B8" : "#64748B" }}>Toll-Free: 1800-180-6127 • helpdesk-swasthsetu@rajasthan.gov.in</div>
                </div>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                style={{ backgroundColor: "#2563EB", color: "#FFFFFF", border: "none", padding: "8px 18px", borderRadius: "14px", fontSize: "12.5px", fontWeight: "700", cursor: "pointer" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
