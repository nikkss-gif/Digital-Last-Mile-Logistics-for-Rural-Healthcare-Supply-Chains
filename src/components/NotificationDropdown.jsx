import React, { useState, useRef, useEffect } from 'react';

export default function NotificationDropdown({ onSelectCategory, isDarkBg, isDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Determine if dark mode is active from props or document.body fallback
  const isDark = isDarkMode !== undefined 
    ? isDarkMode 
    : (isDarkBg !== undefined ? isDarkBg : document.body.classList.contains("dark-mode"));

  const options = [
    { label: 'Gazette Notifications', value: 'Gazette Notifications' },
    { label: 'Circulars', value: 'Circulars' },
    { label: 'Events', value: 'Events' },
    { label: 'Guidelines', value: 'Guidelines' },
    { label: 'ANNEXURE', value: 'ANNEXURE' }
  ];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
      {/* Nav Link Trigger */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        onMouseEnter={() => setIsOpen(true)}
        style={{
          fontSize: "13px",
          fontWeight: "600",
          color: isDark ? (isOpen ? "#38BDF8" : "#CBD5E1") : isOpen ? "#2563EB" : "#334155",
          backgroundColor: "transparent",
          border: "none",
          padding: "6px 14px",
          borderRadius: "20px",
          cursor: "pointer",
          transition: "all 0.2s ease",
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}
      >
        Notification <span style={{ fontSize: "10px", marginTop: "1px" }}>▼</span>
      </button>

      {/* Dropdown Card */}
      {isOpen && (
        <div
          onMouseLeave={() => setIsOpen(false)}
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            width: "210px",
            backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
            borderRadius: "12px",
            boxShadow: isDark ? "0 10px 30px rgba(0, 0, 0, 0.6)" : "0 10px 25px -5px rgba(0, 0, 0, 0.15)",
            border: isDark ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #CBD5E1",
            borderTop: "3px solid #38BDF8",
            zIndex: 1100,
            overflow: "hidden",
            animation: "fadeIn 0.15s ease-out"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", padding: "6px 0" }}>
            {options.map((opt) => (
              <div
                key={opt.value}
                onClick={() => {
                  setIsOpen(false);
                  if (onSelectCategory) {
                    onSelectCategory(opt.value);
                  }
                }}
                style={{
                  padding: "10px 20px",
                  fontSize: "13.5px",
                  fontWeight: "600",
                  color: isDark ? "#E2E8F0" : "#1E293B",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  backgroundColor: "transparent"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = isDark ? "#1E293B" : "#F1F5F9";
                  e.currentTarget.style.color = isDark ? "#38BDF8" : "#2563EB";
                  e.currentTarget.style.paddingLeft = "24px";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = isDark ? "#E2E8F0" : "#1E293B";
                  e.currentTarget.style.paddingLeft = "20px";
                }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
