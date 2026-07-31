import React, { useState } from 'react';
import Icon from './Icon.jsx';
import BrandLogo from './BrandLogo.jsx';
import { USER_ROLES } from '../data/mockData.js';

export default function LoginPage({ isDarkMode = false, onToggleTheme, onLoginSubmit, triggerToast }) {
  const [selectedRole, setSelectedRole] = useState(USER_ROLES[0]); // Default RMSCL Admin
  const [username, setUsername] = useState("r.sharma");
  const [password, setPassword] = useState("••••••••");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLoginSubmit(selectedRole, username);
  };

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDarkMode ? "#06152B" : "#f8fafc",
      padding: "24px",
      fontFamily: "'Inter', sans-serif",
      position: "relative"
    }}>
      {/* Top Floating Theme Toggle */}
      {onToggleTheme && (
        <button
          onClick={onToggleTheme}
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.1)" : "#F1F5F9",
            border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.18)" : "1px solid #CBD5E1",
            color: isDarkMode ? "#FDBA74" : "#475569",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <Icon name={isDarkMode ? "sun" : "moon"} style={{ width: "18px", height: "18px" }} />
        </button>
      )}

      {/* Single Ultra-Clean Centered Card */}
      <div style={{
        maxWidth: "480px",
        width: "100%",
        backgroundColor: isDarkMode ? "#0B192C" : "#ffffff",
        borderRadius: "20px",
        padding: "40px",
        border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #e2e8f0",
        boxShadow: isDarkMode ? "0 10px 30px rgba(0, 0, 0, 0.4)" : "0 10px 30px rgba(15, 23, 42, 0.05)"
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
            <BrandLogo width={56} height={56} />
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: "800", color: isDarkMode ? "#ffffff" : "#0f172a", margin: 0 }}>SwasthSetu</h1>
          <p style={{ fontSize: "12.5px", color: isDarkMode ? "#94A3B8" : "#64748b", marginTop: "4px", margin: 0 }}>
            Digital Healthcare Logistics Portal
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Role Selection Grid */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", display: "block", marginBottom: "8px" }}>
              Select User Role
            </label>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {USER_ROLES.map((role) => {
                const isSelected = selectedRole.id === role.id;
                return (
                  <button
                    type="button"
                    key={role.id}
                    onClick={() => setSelectedRole(role)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "10px",
                      border: isSelected ? "2px solid #0284c7" : (isDarkMode ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid #e2e8f0"),
                      backgroundColor: isSelected ? (isDarkMode ? "rgba(2, 132, 199, 0.25)" : "#f0f9ff") : (isDarkMode ? "rgba(15, 23, 42, 0.85)" : "#ffffff"),
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <div style={{ fontSize: "12.5px", fontWeight: "700", color: isSelected ? (isDarkMode ? "#38BDF8" : "#0369a1") : (isDarkMode ? "#F1F5F9" : "#0f172a") }}>
                      {role.name}
                    </div>
                    <div style={{ fontSize: "10.5px", color: isSelected ? (isDarkMode ? "#7DD3FC" : "#0284c7") : (isDarkMode ? "#94A3B8" : "#64748b"), marginTop: "2px" }}>
                      {role.facility}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Username Input */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", display: "block", marginBottom: "6px" }}>
              Username / Staff ID
            </label>
            <div className="input-wrapper" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", borderRadius: "8px", border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #cbd5e1", backgroundColor: isDarkMode ? "#0F172A" : "#ffffff" }}>
              <Icon name="user" style={{ color: isDarkMode ? "#94A3B8" : "#64748b", width: "16px", height: "16px" }} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter staff ID"
                required
                style={{ border: "none", background: "none", width: "100%", fontSize: "13.5px", outline: "none", color: isDarkMode ? "#ffffff" : "#0f172a" }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: isDarkMode ? "#CBD5E1" : "#475569", display: "block", marginBottom: "6px" }}>
              Password
            </label>
            <div className="input-wrapper" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 14px", borderRadius: "8px", border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid #cbd5e1", backgroundColor: isDarkMode ? "#0F172A" : "#ffffff" }}>
              <Icon name="lock" style={{ color: isDarkMode ? "#94A3B8" : "#64748b", width: "16px", height: "16px" }} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                style={{ border: "none", background: "none", width: "100%", fontSize: "13.5px", outline: "none", color: isDarkMode ? "#ffffff" : "#0f172a" }}
              />
            </div>
          </div>

          {/* Actions Row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: isDarkMode ? "#94A3B8" : "#64748b", cursor: "pointer" }}>
              <input type="checkbox" defaultChecked style={{ accentColor: "#0284c7" }} />
              Remember login session
            </label>
            <button
              type="button"
              onClick={() => triggerToast("Password Reset", "Security verification code dispatched to registered mobile.", "warning")}
              style={{ fontSize: "12px", color: isDarkMode ? "#38BDF8" : "#0284c7", fontWeight: "600", cursor: "pointer", background: "none", border: "none", padding: 0 }}
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              backgroundColor: "#0284c7",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s ease"
            }}
          >
            <span>Sign In as {selectedRole.name}</span>
            <Icon name="arrow-right" style={{ width: "16px", height: "16px" }} />
          </button>
        </form>

        {/* Footer Attribution */}
        <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: isDarkMode ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid #e2e8f0", textAlign: "center" }}>
          <p style={{ fontSize: "11.5px", color: isDarkMode ? "#94A3B8" : "#64748b", margin: 0 }}>
            Government of Rajasthan • RMSCL
          </p>
        </div>
      </div>
    </div>
  );
}
