import React, { useState } from 'react';
import Icon from './Icon.jsx';

export default function LoginPage({ onLoginSubmit, triggerToast }) {
  const [phcCode, setPhcCode] = useState("PHC-KALYANPUR-32");
  const [username, setUsername] = useState("r.sharma");
  const [password, setPassword] = useState("••••••••");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLoginSubmit(phcCode, username);
  };

  return (
    <div className="login-page active">
      <div className="login-container">
        {/* Left side Illustration */}
        <div className="login-left">
          <div className="brand-header">
            <div className="logo">
              <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L4 14V24C4 35 12.3 43.4 24 46C35.7 43.4 44 35 44 24V14L24 4Z" fill="url(#logo-grad-bg)"/>
                <path d="M24 14V34" stroke="white" strokeWidth="5" strokeLinecap="round"/>
                <path d="M14 24H34" stroke="white" strokeWidth="5" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="logo-grad-bg" x1="4" y1="4" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00b4db"/>
                    <stop offset="1" stopColor="#0083b0"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="logo-text">
                <span className="logo-main">ArogyaReach</span>
                <span className="logo-sub">Pharmacist Portal</span>
              </div>
            </div>
          </div>

          <div className="illustration-container">
            <svg className="login-illustration" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="600" height="400" rx="20" fill="url(#bg-gradient)" />
              <circle cx="300" cy="200" r="160" fill="url(#glow-gradient)" opacity="0.15" />
              
              <path d="M 0 350 Q 150 320 300 350 T 600 350 L 600 400 L 0 400 Z" fill="#e8f5e9" opacity="0.5" />
              <path d="M 0 370 Q 200 340 400 370 T 600 360 L 600 400 L 0 400 Z" fill="#c8e6c9" />
              <line x1="0" y1="380" x2="600" y2="380" stroke="#81c784" strokeWidth="2" strokeDasharray="8 8" />

              <path d="M 120 280 Q 250 180 380 270" stroke="url(#line-gradient-1)" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 6" />
              <path d="M 380 270 Q 450 200 480 280" stroke="url(#line-gradient-2)" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 5" />
              
              <g transform="translate(60, 200)">
                <rect x="10" y="40" width="100" height="60" rx="6" fill="#ffffff" stroke="#0083b0" strokeWidth="3" />
                <rect x="25" y="65" width="30" height="35" rx="3" fill="#e0f2f1" />
                <rect x="70" y="65" width="30" height="35" rx="3" fill="#e0f2f1" />
                <path d="M 10 65 L 110 65" stroke="#cfd8dc" strokeWidth="2" />
                <polygon points="5,40 60,10 115,40" fill="#0083b0" />
                <circle cx="60" cy="28" r="6" fill="#ffffff" />
                <path d="M 60 25 L 60 31 M 57 28 L 63 28" stroke="#0083b0" strokeWidth="1.5" />
                <text x="60" y="90" fontFamily="Poppins" fontSize="9" fontWeight="bold" fill="#0083b0" textAnchor="middle">DISTRICT WH</text>
              </g>

              <g transform="translate(420, 210)">
                <rect x="10" y="30" width="110" height="70" rx="8" fill="#ffffff" stroke="#2e7d32" strokeWidth="3" />
                <rect x="45" y="60" width="40" height="40" rx="4" fill="#e8f5e9" />
                <rect x="55" y="10" width="20" height="20" rx="4" fill="#4caf50" />
                <path d="M 65 14 V 26 M 59 20 H 71" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <rect x="20" y="45" width="20" height="20" rx="2" fill="#cfd8dc" />
                <rect x="90" y="45" width="20" height="20" rx="2" fill="#cfd8dc" />
                <line x1="65" y1="60" x2="65" y2="100" stroke="#2e7d32" strokeWidth="1.5" />
                <text x="65" y="85" fontFamily="Poppins" fontSize="10" fontWeight="bold" fill="#2e7d32" textAnchor="middle">PHC</text>
              </g>

              <g id="illustration-van" transform="translate(240, 290)">
                <ellipse cx="60" cy="55" rx="55" ry="8" fill="#000" opacity="0.15" />
                <path d="M 5 15 H 65 V 50 H 5 Z" fill="#ffffff" />
                <path d="M 65 15 H 95 L 110 32 V 50 H 65 Z" fill="#00b4db" />
                <path d="M 85 20 H 95 L 105 32 H 85 Z" fill="#e0f7fa" />
                <circle cx="30" cy="50" r="12" fill="#37474f" />
                <circle cx="30" cy="50" r="5" fill="#ffffff" />
                <circle cx="85" cy="50" r="12" fill="#37474f" />
                <circle cx="85" cy="50" r="5" fill="#ffffff" />
                <rect x="25" y="22" width="16" height="16" rx="3" fill="#2e7d32" />
                <path d="M 33 25 V 35 M 29 30 H 37" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 67 25 L 75 30 L 67 35" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              <g transform="translate(180, 110)" className="floating-item">
                <rect x="0" y="0" width="45" height="45" rx="12" fill="#ffffff" stroke="#e0f2f1" strokeWidth="1.5" />
                <path d="M 12 22 H 32 M 22 12 V 32" stroke="#00b4db" strokeWidth="4" strokeLinecap="round" />
              </g>

              <g transform="translate(370, 90)" className="floating-item delay-1">
                <rect x="0" y="0" width="45" height="45" rx="12" fill="#ffffff" stroke="#e8f5e9" strokeWidth="1.5" />
                <rect x="12" y="18" width="22" height="10" rx="5" fill="#81c784" transform="rotate(-30 23 23)" />
                <rect x="23" y="12" width="11" height="10" rx="0" fill="#2e7d32" transform="rotate(-30 23 23)" />
              </g>

              <g transform="translate(280, 50)" className="floating-item delay-2">
                <rect x="0" y="0" width="45" height="45" rx="12" fill="#ffffff" stroke="#eceff1" strokeWidth="1.5" />
                <rect x="15" y="13" width="15" height="20" rx="2" fill="#b0bec5" />
                <rect x="17" y="10" width="11" height="4" rx="1" fill="#37474f" />
                <line x1="18" y1="18" x2="27" y2="18" stroke="#ffffff" strokeWidth="1.5" />
                <line x1="18" y1="22" x2="27" y2="22" stroke="#ffffff" strokeWidth="1.5" />
                <line x1="18" y1="26" x2="24" y2="26" stroke="#ffffff" strokeWidth="1.5" />
              </g>

              <defs>
                <linearGradient id="bg-gradient" x1="0" y1="0" x2="600" y2="400" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f4fbf7" />
                  <stop offset="1" stopColor="#eef8fc" />
                </linearGradient>
                <linearGradient id="glow-gradient" x1="300" y1="40" x2="300" y2="360" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00b4db" />
                  <stop offset="1" stopColor="#2e7d32" />
                </linearGradient>
                <linearGradient id="line-gradient-1" x1="120" y1="280" x2="380" y2="270" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00b4db" />
                  <stop offset="1" stopColor="#4caf50" />
                </linearGradient>
                <linearGradient id="line-gradient-2" x1="380" y1="270" x2="480" y2="280" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4caf50" />
                  <stop offset="1" stopColor="#00b4db" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="login-tagline">
            <h1>Smart Healthcare Logistics for Rural India</h1>
            <p>Connecting Community Health Centers (CHC) and Primary Health Centers (PHC) with seamless, digital medical supply lines.</p>
          </div>
        </div>

        {/* Right side login card */}
        <div className="login-right">
          <div className="login-card">
            <div className="login-header">
              <h2>Pharmacist Portal</h2>
              <p>Enter your credentials to access the Indent Management Dashboard</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>PHC / CHC Code</label>
                <div className="input-wrapper">
                  <Icon name="hospital" />
                  <input type="text" value={phcCode} onChange={(e) => setPhcCode(e.target.value)} placeholder="e.g. PHC-KALYANPUR-32" required />
                </div>
              </div>

              <div className="form-group">
                <label>Username</label>
                <div className="input-wrapper">
                  <Icon name="user" />
                  <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" required />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <Icon name="lock" />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" required />
                </div>
              </div>

              <div className="form-actions-row">
                <label className="checkbox-container">
                  <input type="checkbox" defaultChecked />
                  <span className="checkmark"></span>
                  Remember this center
                </label>
                <button type="button" className="btn-text" onClick={() => triggerToast("Reset Requested", "Instructions sent to registered device.", "warning")}>
                  Forgot Password?
                </button>
              </div>

              <button type="submit" className="btn-primary">
                <span>Sign In to Dashboard</span>
                <Icon name="arrow-right" />
              </button>
            </form>
          </div>

          <div className="login-footer">
            <p>Government of India • Digital Healthcare Supply Chain</p>
            <div className="footer-links">
              <a href="#">Security Policy</a>
              <span>•</span>
              <a href="#">Support Helpline</a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
