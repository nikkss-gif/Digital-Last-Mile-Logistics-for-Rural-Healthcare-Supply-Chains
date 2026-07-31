import React, { useState } from 'react';
import Icon from './Icon.jsx';

// Crisp High-Resolution Vector Indian National Flag (Tiranga) for Windows/All OS
const IndianFlagIcon = ({ width = 20, height = 13 }) => (
  <svg width={width} height={height} viewBox="0 0 30 20" style={{ borderRadius: "2px", boxShadow: "0 0 2px rgba(0,0,0,0.4)", flexShrink: 0, display: "inline-block", verticalAlign: "middle" }}>
    <rect width="30" height="6.67" fill="#FF671F" />
    <rect y="6.67" width="30" height="6.67" fill="#FFFFFF" />
    <rect y="13.34" width="30" height="6.67" fill="#046A38" />
    <circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth="0.7" />
    <circle cx="15" cy="10" r="0.6" fill="#000080" />
    {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map((deg) => (
      <line
        key={deg}
        x1="15"
        y1="10"
        x2={15 + 2.3 * Math.cos((deg * Math.PI) / 180)}
        y2={10 + 2.3 * Math.sin((deg * Math.PI) / 180)}
        stroke="#000080"
        strokeWidth="0.35"
      />
    ))}
  </svg>
);

export default function TopGovHeader({
  isDarkMode,
  onToggleTheme,
  onBackToHome,
  onAboutClick,
  onActsClick,
  onContactClick,
  onLoginClick
}) {
  const [activeScale, setActiveScale] = useState('normal'); // 'small' | 'normal' | 'large'
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScreenReaderModalOpen, setIsScreenReaderModalOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // 1. Text Resizer Handler (A-, A, A+) that scales the whole page in real-time
  const handleScaleChange = (mode) => {
    setActiveScale(mode);
    if (mode === 'small') {
      document.body.style.zoom = "0.9";
      document.documentElement.style.fontSize = "16px";
    } else if (mode === 'normal') {
      document.body.style.zoom = "1.0";
      document.documentElement.style.fontSize = "19px";
    } else if (mode === 'large') {
      document.body.style.zoom = "1.18";
      document.documentElement.style.fontSize = "22px";
    }
  };

  // 2. Skip to Main Content Handler
  const handleSkipToContent = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const mainEl = document.getElementById('main-content') || document.getElementById('hero') || document.querySelector('main') || document.querySelector('section');
    if (mainEl) {
      mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const focusable = mainEl.querySelector('button, a, input, [tabindex="0"]');
      if (focusable) focusable.focus();
    }
  };

  // 3. Audio Announcement for Screen Reader Demo
  const handleToggleAudioSpeech = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
      } else {
        const text = "Welcome to SwasthSetu, Digital Last-Mile Logistics Portal for Rural Healthcare Supply Chains, RMSCL Government of Rajasthan. Screen reader accessibility mode is active.";
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        setIsPlayingAudio(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert("Text-to-speech is not supported in this browser environment.");
    }
  };

  // Quick Portal Search Items
  const searchableItems = [
    { title: "Home & Portal Dashboard", desc: "Main landing page with live telemetry & stats", action: onBackToHome, category: "Navigation" },
    { title: "About Us & Infrastructure", desc: "RMSCL healthcare logistics mandate and mission", action: onAboutClick, category: "Information" },
    { title: "Acts & Gazette Rules", desc: "Drugs & Cosmetics rules, G.S.R. notifications", action: onActsClick, category: "Regulatory" },
    { title: "Contact Us & Grievance", desc: "Corporate office, helpline numbers, & support", action: onContactClick, category: "Support" },
    { title: "Staff Login / Portal Portal", desc: "Access warehouse & district drug inventory portal", action: onLoginClick, category: "Authentication" },
    { title: "Medicine Stock & Inventory", desc: "Track DDW drug availability & batch verification", action: onBackToHome, category: "Logistics" },
    { title: "Cold Chain Telematics", desc: "Real-time temperature monitoring for vaccines", action: onBackToHome, category: "Logistics" }
  ];

  const filteredItems = searchableItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div style={{
        backgroundColor: isDarkMode ? "#030C1B" : "#031B4E",
        color: "#FFFFFF",
        fontSize: "12px",
        fontWeight: "600",
        padding: "6px 36px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
        zIndex: 1002,
        position: "relative"
      }}>
        {/* Left side: Flag, Country Name, Resizer (A- A A+), Search & Theme Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {/* India Flag + Text */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <IndianFlagIcon width={22} height={15} />
            <span style={{ fontSize: "12.5px", fontWeight: "700", letterSpacing: "0.2px" }}>Government of India</span>
          </div>

          <div style={{ width: "1px", height: "14px", backgroundColor: "rgba(255, 255, 255, 0.3)" }}></div>

          {/* Text Resizer A- A A+ (100% Working) */}
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <button
              onClick={() => handleScaleChange('small')}
              style={{
                backgroundColor: activeScale === 'small' ? "#2563EB" : "rgba(255, 255, 255, 0.15)",
                border: activeScale === 'small' ? "1.5px solid #60A5FA" : "1px solid rgba(255, 255, 255, 0.35)",
                color: "#FFFFFF",
                borderRadius: "4px",
                padding: "2px 8px",
                fontSize: "11.5px",
                fontWeight: "800",
                cursor: "pointer",
                boxShadow: activeScale === 'small' ? "0 0 8px rgba(37, 99, 235, 0.6)" : "none",
                transition: "all 0.2s ease"
              }}
              title="Decrease Font & Layout Zoom (A-)"
            >
              A<sup>-</sup>
            </button>
            
            <button
              onClick={() => handleScaleChange('normal')}
              style={{
                backgroundColor: activeScale === 'normal' ? "#2563EB" : "rgba(255, 255, 255, 0.15)",
                border: activeScale === 'normal' ? "1.5px solid #60A5FA" : "1px solid rgba(255, 255, 255, 0.35)",
                color: "#FFFFFF",
                borderRadius: "4px",
                padding: "2px 8px",
                fontSize: "11.5px",
                fontWeight: "800",
                cursor: "pointer",
                boxShadow: activeScale === 'normal' ? "0 0 8px rgba(37, 99, 235, 0.6)" : "none",
                transition: "all 0.2s ease"
              }}
              title="Standard Default Size (A)"
            >
              A
            </button>
            
            <button
              onClick={() => handleScaleChange('large')}
              style={{
                backgroundColor: activeScale === 'large' ? "#2563EB" : "rgba(255, 255, 255, 0.15)",
                border: activeScale === 'large' ? "1.5px solid #60A5FA" : "1px solid rgba(255, 255, 255, 0.35)",
                color: "#FFFFFF",
                borderRadius: "4px",
                padding: "2px 8px",
                fontSize: "11.5px",
                fontWeight: "800",
                cursor: "pointer",
                boxShadow: activeScale === 'large' ? "0 0 8px rgba(37, 99, 235, 0.6)" : "none",
                transition: "all 0.2s ease"
              }}
              title="Increase Font & Layout Zoom (A+)"
            >
              A<sup>+</sup>
            </button>
          </div>

          {/* Search Button (Opens Search Modal) */}
          <button
            onClick={() => setIsSearchOpen(true)}
            style={{
              backgroundColor: isSearchOpen ? "#2563EB" : "rgba(255, 255, 255, 0.15)",
              border: "1px solid rgba(255, 255, 255, 0.35)",
              color: "#FFFFFF",
              borderRadius: "4px",
              padding: "3px 8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.3)"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = isSearchOpen ? "#2563EB" : "rgba(255, 255, 255, 0.15)"}
            title="Open Quick Search Modal"
          >
            <Icon name="search" style={{ width: "13px", height: "13px", color: "#FFFFFF" }} />
          </button>
        </div>

        {/* Right side: Screen Reader Access | Skip to main content (FULLY WORKING) */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* 1. Screen Reader Access Button */}
          <button
            onClick={() => setIsScreenReaderModalOpen(true)}
            style={{
              backgroundColor: "transparent",
              border: "none",
              color: "#E2E8F0",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#38BDF8"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#E2E8F0"}
            title="Open Screen Reader Access & Audio Guide"
          >
            Screen Reader Access
          </button>

          <span style={{ color: "rgba(255, 255, 255, 0.4)", fontWeight: "300" }}>|</span>

          {/* 2. Skip to Main Content Button */}
          <button
            onClick={handleSkipToContent}
            style={{
              backgroundColor: "transparent",
              border: "none",
              color: "#E2E8F0",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#38BDF8"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#E2E8F0"}
            title="Scroll directly down to main content area"
          >
            Skip to main content
          </button>
        </div>
      </div>

      {/* 1. SCREEN READER ACCESS & ACCESSIBILITY MODAL */}
      {isScreenReaderModalOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(15, 23, 42, 0.75)",
          backdropFilter: "blur(8px)",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }} onClick={() => {
          if (isPlayingAudio && window.speechSynthesis) window.speechSynthesis.cancel();
          setIsPlayingAudio(false);
          setIsScreenReaderModalOpen(false);
        }}>
          <div style={{
            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.15)" : "1px solid #E2E8F0",
            borderRadius: "18px",
            width: "90%",
            maxWidth: "540px",
            padding: "28px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
            color: isDarkMode ? "#F8FAFC" : "#0F172A"
          }} onClick={(e) => e.stopPropagation()}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}>♿</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "800" }}>Screen Reader Access</h3>
                  <p style={{ margin: "2px 0 0 0", fontSize: "13px", color: isDarkMode ? "#94A3B8" : "#64748B" }}>
                    Accessibility Compliance & Audio Assistance
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  if (isPlayingAudio && window.speechSynthesis) window.speechSynthesis.cancel();
                  setIsPlayingAudio(false);
                  setIsScreenReaderModalOpen(false);
                }}
                style={{
                  backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "#F1F5F9",
                  border: "none",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                  fontSize: "16px",
                  color: isDarkMode ? "#CBD5E1" : "#475569"
                }}
              >
                ✕
              </button>
            </div>

            {/* Audio Overview Player */}
            <div style={{
              backgroundColor: isDarkMode ? "rgba(56, 189, 248, 0.1)" : "#EFF6FF",
              border: isDarkMode ? "1px solid rgba(56, 189, 248, 0.25)" : "1px solid #BFDBFE",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}>
              <div>
                <div style={{ fontWeight: "700", fontSize: "14px", color: isDarkMode ? "#38BDF8" : "#1D4ED8" }}>
                  🔊 Voice Speech Synthesis
                </div>
                <div style={{ fontSize: "12.5px", color: isDarkMode ? "#CBD5E1" : "#334155", marginTop: "2px" }}>
                  {isPlayingAudio ? "Playing audio overview of SwasthSetu..." : "Listen to audio summary of SwasthSetu portal"}
                </div>
              </div>

              <button
                onClick={handleToggleAudioSpeech}
                style={{
                  backgroundColor: isPlayingAudio ? "#EF4444" : "#2563EB",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 16px",
                  fontWeight: "700",
                  fontSize: "13px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}
              >
                {isPlayingAudio ? "⏹ Stop Audio" : "▶ Play Audio"}
              </button>
            </div>

            {/* Supported Screen Readers List */}
            <div style={{ marginBottom: "20px" }}>
              <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "8px" }}>
                Compatible Screen Reader Software:
              </div>
              <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "13.5px", color: isDarkMode ? "#CBD5E1" : "#475569", lineHeight: "1.6" }}>
                <li><strong>NVDA (NonVisual Desktop Access)</strong> - Windows</li>
                <li><strong>JAWS (Job Access With Speech)</strong> - Windows</li>
                <li><strong>VoiceOver</strong> - macOS & iOS</li>
                <li><strong>Windows Narrator</strong> - Built-in Windows Accessibility</li>
                <li><strong>TalkBack</strong> - Android Devices</li>
              </ul>
            </div>

            {/* Keyboard Shortcuts */}
            <div style={{
              backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.03)" : "#F8FAFC",
              borderRadius: "10px",
              padding: "14px",
              border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid #E2E8F0"
            }}>
              <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "6px" }}>
                ⌨️ Keyboard Accessibility Shortcuts:
              </div>
              <div style={{ fontSize: "12.5px", color: isDarkMode ? "#94A3B8" : "#64748B", lineHeight: "1.5" }}>
                • Press <code>Tab</code> to move focus through interactive elements.<br />
                • Press <code>Shift + Tab</code> to move backward.<br />
                • Press <code>Enter</code> or <code>Space</code> to activate buttons & links.<br />
                • Click <strong>"Skip to main content"</strong> to jump directly past the header.
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. QUICK PORTAL SEARCH MODAL */}
      {isSearchOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(15, 23, 42, 0.75)",
          backdropFilter: "blur(8px)",
          zIndex: 9999,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: "90px"
        }} onClick={() => setIsSearchOpen(false)}>
          
          <div style={{
            backgroundColor: isDarkMode ? "#0F172A" : "#FFFFFF",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.15)" : "1px solid #E2E8F0",
            borderRadius: "16px",
            width: "90%",
            maxWidth: "600px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
            overflow: "hidden",
            color: isDarkMode ? "#F8FAFC" : "#0F172A"
          }} onClick={(e) => e.stopPropagation()}>
            
            {/* Search Input Bar */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "16px 20px",
              borderBottom: isDarkMode ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid #E2E8F0"
            }}>
              <Icon name="search" style={{ width: "20px", height: "20px", color: isDarkMode ? "#38BDF8" : "#2563EB" }} />
              <input
                type="text"
                autoFocus
                placeholder="Search SwasthSetu portal (e.g. Acts, Inventory, Contact, Login)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  backgroundColor: "transparent",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: isDarkMode ? "#FFFFFF" : "#0F172A"
                }}
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  color: isDarkMode ? "#94A3B8" : "#64748B",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  padding: "4px 8px",
                  borderRadius: "6px"
                }}
              >
                ESC
              </button>
            </div>

            {/* Search Results List */}
            <div style={{ maxHeight: "360px", overflowY: "auto", padding: "12px" }}>
              {filteredItems.length > 0 ? (
                filteredItems.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setIsSearchOpen(false);
                      if (item.action) item.action();
                    }}
                    style={{
                      padding: "12px 16px",
                      borderRadius: "10px",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      transition: "all 0.15s ease",
                      marginBottom: "4px",
                      backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.03)" : "#F8FAFC"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isDarkMode ? "rgba(56, 189, 248, 0.12)" : "#EFF6FF"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = isDarkMode ? "rgba(255, 255, 255, 0.03)" : "#F8FAFC"}
                  >
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: "700", color: isDarkMode ? "#FFFFFF" : "#0F172A" }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: "13px", color: isDarkMode ? "#94A3B8" : "#64748B", marginTop: "2px" }}>
                        {item.desc}
                      </div>
                    </div>

                    <span style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      padding: "3px 8px",
                      borderRadius: "12px",
                      backgroundColor: isDarkMode ? "rgba(56, 189, 248, 0.15)" : "#DBEAFE",
                      color: isDarkMode ? "#38BDF8" : "#1E40AF"
                    }}>
                      {item.category}
                    </span>
                  </div>
                ))
              ) : (
                <div style={{ padding: "32px", textAlign: "center", color: isDarkMode ? "#94A3B8" : "#64748B", fontSize: "14px" }}>
                  No portal sections found for "{searchQuery}". Try searching for 'Acts', 'Contact', or 'Inventory'.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
