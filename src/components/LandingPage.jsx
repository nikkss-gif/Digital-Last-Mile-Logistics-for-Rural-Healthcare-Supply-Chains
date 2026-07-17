import React, { useState, useEffect } from 'react';
import Icon from './Icon.jsx';

export default function LandingPage({ onLoginClick, triggerToast }) {
  const [scrolled, setScrolled] = useState(false);
  
  // FAQ accordion state
  const [activeFaq, setActiveFaq] = useState(null);

  const faqItems = [
    {
      q: "What is ArogyaReach and how does it benefit rural healthcare?",
      a: "ArogyaReach is a smart, AI-enabled logistics platform designed to optimize public healthcare supply lines from district warehouses to remote Primary (PHC) and Community (CHC) Health Centers. It prevents medicine shortages and reduces drug wastage by proactive redistribution."
    },
    {
      q: "How does the offline-first mode work in remote areas with poor internet?",
      a: "ArogyaReach runs locally using SQLite databases on mobile and web clients. Pharmacists can log drug issues and receive shipments completely offline. The app automatically syncs all records to the AWS cloud PostgreSQL server once network connectivity is restored."
    },
    {
      q: "How does the AI engine predict medicine demand?",
      a: "The Python-based AI engine analyzes local clinic dispense logs, seasonal disease spikes (such as dengue or malaria spikes during monsoons), and geographic demographic profiles to predict local clinic consumption 3 months in advance."
    },
    {
      q: "How does the system prevent medicine wastage due to expiry?",
      a: "The platform tracks medicine batch release dates. When medicines approach their expiry, the AI automatically alerts managers and recommends redistributing the stock to nearby high-consumption clinics."
    },
    {
      q: "How does route optimization save costs?",
      a: "By integrating with the Google Maps API, the system clusters multiple pending indents and plans the most fuel-efficient delivery routes, which decreases total vehicle route costs by approximately 30%."
    },
    {
      q: "How does QR/Barcode scanning ensure supply chain safety?",
      a: "Every shipment is scanned during packing and receipt. This creates a secure, digital audit trail of dispatch logs and eliminates fake indents or transit leakages."
    }
  ];

  // Handle scroll detection for sticky navbar blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };



  return (
    <div className="landing-wrapper">
      
      {/* ------------------ NAVBAR ------------------ */}
      <header className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="landing-nav-container">
          <div className="landing-brand" onClick={(e) => handleSmoothScroll(e, 'home')}>
            <svg width="34" height="34" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4L4 14V24C4 35 12.3 43.4 24 46C35.7 43.4 44 35 44 24V14L24 4Z" fill="url(#nav-logo-grad)" />
              <path d="M24 14V34" stroke="white" strokeWidth="5" strokeLinecap="round" />
              <path d="M14 24H34" stroke="white" strokeWidth="5" strokeLinecap="round" />
              <defs>
                <linearGradient id="nav-logo-grad" x1="4" y1="4" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#2563EB" />
                  <stop offset="1" stopColor="#16A34A" />
                </linearGradient>
              </defs>
            </svg>
            <span className="brand-text">ArogyaReach</span>
          </div>

          <nav className="landing-nav-menu">
            <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')}>Home</a>
            <a href="#services" onClick={(e) => handleSmoothScroll(e, 'services')}>Services</a>
            <a href="#why-choose-us" onClick={(e) => handleSmoothScroll(e, 'why-choose-us')}>Why Us</a>
            <a href="#workflow" onClick={(e) => handleSmoothScroll(e, 'workflow')}>How It Works</a>
          </nav>

          <div className="landing-nav-actions">
            <button className="btn-login-flat" onClick={onLoginClick}>Login</button>
            <button className="btn-started-cta" onClick={onLoginClick}>Get Started</button>
          </div>
        </div>
      </header>

      {/* ------------------ SECTION 1: HERO ------------------ */}
      <section id="home" className="hero-section">
        <div className="hero-bg-decorations">
          <div className="floating-bubble bubble-1"><Icon name="pill" /></div>
          <div className="floating-bubble bubble-2"><Icon name="thermometer-snowflake" /></div>
          <div className="floating-bubble bubble-3"><Icon name="activity" /></div>
          <div className="floating-bubble bubble-4"><Icon name="shield-check" /></div>
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <span className="pill-badge-primary">
              <Icon name="zap" /> AI-Powered Last-Mile Logistics
            </span>
            <h1 className="hero-title">
              Smart Healthcare Logistics for <span>Rural India</span>
            </h1>
            <p className="hero-subtitle">
              ArogyaReach bridges the gap between district warehouses and remote rural clinics. By combining offline-first mobile apps, predictive AI demand forecasting, and optimized vehicle routes, we eliminate medicine shortages and reduce government wastage.
            </p>
            <div className="hero-buttons">
              <button className="btn-started-cta lg" onClick={onLoginClick}>
                Access Pharmacist Portal <Icon name="arrow-right" />
              </button>
              <button className="btn-demo-outline" onClick={() => triggerToast("Proposal Downloaded", "The ArogyaReach full Project Proposal has been prepared successfully.", "success")}>
                <Icon name="file-text" /> Read Proposal
              </button>
            </div>
            
            <div className="hero-status-widget">
              <div className="pulse-dot"></div>
              <span>National Health Mission (NHM) & Digital India Aligned</span>
            </div>
          </div>

          {/* SVG Illustration */}
          <div className="hero-illustration">
            <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-svg">
              <rect width="600" height="500" rx="30" fill="url(#hero-bg-grad)" />
              
              {/* Grid Lines */}
              <path d="M 0 100 H 600 M 0 200 H 600 M 0 300 H 600 M 0 400 H 600" stroke="#f1f5f9" strokeWidth="1.5" />
              <path d="M 100 0 V 500 M 200 0 V 500 M 300 0 V 500 M 400 0 V 500 M 500 0 V 500" stroke="#f1f5f9" strokeWidth="1.5" />
              
              {/* Drone & Path */}
              <path d="M 400 100 Q 480 60 520 180" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 6" className="animated-dash" />
              <g transform="translate(500, 160)" className="floating-item">
                <circle cx="20" cy="20" r="16" fill="#eff6ff" stroke="#2563EB" strokeWidth="2" />
                <path d="M 12 18 H 28 M 20 10 V 26" stroke="#2563EB" strokeWidth="3" />
                <text x="20" y="44" fontFamily="Inter" fontSize="9" fontWeight="bold" fill="#2563EB" textAnchor="middle">DRONE</text>
              </g>

              {/* Warehouse Depot */}
              <g transform="translate(60, 80)">
                <rect x="0" y="0" width="160" height="120" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                <rect x="0" y="0" width="160" height="32" rx="16" fill="#2563EB" />
                <rect x="0" y="16" width="160" height="16" fill="#2563EB" />
                <circle cx="24" cy="16" r="6" fill="#ffffff" />
                <text x="44" y="21" fontFamily="Poppins" fontSize="11" fontWeight="bold" fill="#ffffff">DISTRICT DEPOT</text>
                
                {/* Micro graphs inside */}
                <rect x="20" y="48" width="120" height="8" rx="4" fill="#f1f5f9" />
                <rect x="20" y="48" width="90" height="8" rx="4" fill="#16A34A" />
                <text x="20" y="72" fontFamily="Inter" fontSize="10" fill="#64748b">Stock Capacity: 75%</text>
                
                {/* Package boxes */}
                <rect x="20" y="85" width="22" height="22" rx="4" fill="#fed7aa" stroke="#f97316" strokeWidth="1.5" />
                <rect x="48" y="85" width="22" height="22" rx="4" fill="#fed7aa" stroke="#f97316" strokeWidth="1.5" />
                <rect x="76" y="85" width="22" height="22" rx="4" fill="#fed7aa" stroke="#f97316" strokeWidth="1.5" />
              </g>

              {/* Delivery Vehicle */}
              <g transform="translate(80, 290)" className="driving-truck">
                <ellipse cx="60" cy="55" rx="55" ry="8" fill="#000000" opacity="0.1" />
                <path d="M 5 15 H 65 V 50 H 5 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
                <path d="M 65 15 H 95 L 110 32 V 50 H 65 Z" fill="#2563EB" />
                <path d="M 85 20 H 95 L 105 32 H 85 Z" fill="#e0f7fa" />
                <circle cx="30" cy="50" r="12" fill="#334155" />
                <circle cx="30" cy="50" r="5" fill="#ffffff" />
                <circle cx="85" cy="50" r="12" fill="#334155" />
                <circle cx="85" cy="50" r="5" fill="#ffffff" />
                <text x="35" y="36" fontFamily="Poppins" fontSize="8" fontWeight="bold" fill="#16A34A">GPS ON</text>
              </g>

              {/* Hospital Center */}
              <g transform="translate(360, 240)">
                <rect x="0" y="0" width="180" height="140" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                <rect x="0" y="0" width="180" height="32" rx="16" fill="#16A34A" />
                <rect x="0" y="16" width="180" height="16" fill="#16A34A" />
                <path d="M 90 6 V 26 M 80 16 H 100" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                
                {/* Stats panel inside */}
                <rect x="20" y="48" width="140" height="40" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
                <text x="30" y="62" fontFamily="Inter" fontSize="10" fontWeight="bold" fill="#1e293b">PHC Kalyanpur</text>
                <text x="30" y="78" fontFamily="Inter" fontSize="9" fill="#2563EB">Indent: Approved (IND-0012)</text>
                
                {/* QR scanning visual */}
                <g transform="translate(20, 98)">
                  <rect x="0" y="0" width="24" height="24" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
                  <path d="M 4 4 H 8 V 8 H 4 Z M 16 4 H 20 V 8 H 16 Z M 4 16 H 8 V 20 H 4 Z" fill="#475569" />
                  <line x1="-5" y1="12" x2="29" y2="12" stroke="#ef4444" strokeWidth="1.5" className="laser-beam" />
                  <text x="32" y="16" fontFamily="Inter" fontSize="9" fill="#475569">QR Verified</text>
                </g>
              </g>

              {/* Connecting Routes Visual */}
              <path d="M 220 140 H 280 V 310 H 360" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 8" className="animated-dash" />

              {/* Data Analytics Bubble */}
              <g transform="translate(280, 20)">
                <rect x="0" y="0" width="120" height="60" rx="12" fill="#ffffff" stroke="#2563EB" strokeWidth="1.5" />
                <path d="M 20 40 L 40 20 L 60 30 L 100 10" fill="none" stroke="#2563EB" strokeWidth="2" />
                <circle cx="100" cy="10" r="4" fill="#ef4444" />
                <text x="10" y="52" fontFamily="Inter" fontSize="8" fill="#64748b">AI Demand Forecasting</text>
              </g>

              <defs>
                <linearGradient id="hero-bg-grad" x1="0" y1="0" x2="600" y2="500" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f8fafc" />
                  <stop offset="1" stopColor="#f1f5f9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>

      {/* ------------------ SECTION: CORE SERVICES ------------------ */}
      <section id="services" className="solution-section" style={{ backgroundColor: "#ffffff", padding: "80px 0", borderBottom: "1px solid #e2e8f0" }}>
        <div className="section-container" style={{ maxWidth: "1480px", margin: "0 auto", padding: "0 24px" }}>
          <div className="section-header" style={{ marginBottom: "50px" }}>
            <span className="pill-badge-primary">Services Suite</span>
            <h2>Core Platform Services</h2>
            <p>Our integrated logistics and analytics services built to resolve last-mile rural drug shortages.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px" }} className="services-grid-responsive">
            
            {/* Service 1 */}
            <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "40px 30px", borderRadius: "20px", transition: "transform 0.2s ease, box-shadow 0.2s ease" }} className="service-card-hover">
              <div style={{ backgroundColor: "#eff6ff", color: "#2563EB", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                <Icon name="cpu" style={{ width: "24px", height: "24px" }} />
              </div>
              <h3 style={{ fontFamily: "Poppins", fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>AI Demand Forecasting</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.6" }}>
                Nightly machine learning runs process local clinic dispense history and seasonal infection trends, forecasting inventory requirements up to 3 months in advance.
              </p>
            </div>

            {/* Service 2 */}
            <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "40px 30px", borderRadius: "20px", transition: "transform 0.2s ease, box-shadow 0.2s ease" }} className="service-card-hover">
              <div style={{ backgroundColor: "#f0fdf4", color: "#16A34A", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                <Icon name="wifi-off" style={{ width: "24px", height: "24px" }} />
              </div>
              <h3 style={{ fontFamily: "Poppins", fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>Offline-First Mobile Sync</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.6" }}>
                Pharmacists and drivers log stock issues, arrivals, and receipt verifications locally on SQLite databases. Records automatically sync once network returns.
              </p>
            </div>

            {/* Service 3 */}
            <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "40px 30px", borderRadius: "20px", transition: "transform 0.2s ease, box-shadow 0.2s ease" }} className="service-card-hover">
              <div style={{ backgroundColor: "#eff6ff", color: "#2563EB", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                <Icon name="route" style={{ width: "24px", height: "24px" }} />
              </div>
              <h3 style={{ fontFamily: "Poppins", fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>Google Maps Optimization</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.6" }}>
                Calculates the most efficient multi-stop vehicle delivery routes from district depots to rural PHCs, reducing average travel times by 30% and saving fuel.
              </p>
            </div>

          </div>
        </div>
      </section>




      {/* ------------------ SECTION: WHY CHOOSE US (STRATEGIC COMPARISON) ------------------ */}
      <section id="why-choose-us" className="why-choose-us-section" style={{ backgroundColor: "#ffffff", padding: "80px 0", borderBottom: "1px solid #e2e8f0" }}>
        <div className="section-container" style={{ maxWidth: "1480px", margin: "0 auto", padding: "0 24px" }}>
          <div className="section-header" style={{ marginBottom: "48px", textAlign: "center" }}>
            <span className="pill-badge-primary">Strategic Advantage</span>
            <h2>Why Choose ArogyaReach?</h2>
            <p>Purpose-built logistics features engineered specifically for public healthcare systems in remote areas.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {/* Card 1 */}
            <div style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "32px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden"
            }} className="why-card">
              <div style={{
                backgroundColor: "#eff6ff",
                color: "#2563EB",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px"
              }}>
                <Icon name="wifi-off" style={{ width: "24px", height: "24px" }} />
              </div>
              <h3 style={{ fontFamily: "Poppins", fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>Offline-First Sync</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.6" }}>
                Our application runs continuously in zero-network regions. Data is stored locally and syncs back to AWS cloud servers automatically as soon as internet is detected.
              </p>
            </div>

            {/* Card 2 */}
            <div style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "32px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden"
            }} className="why-card">
              <div style={{
                backgroundColor: "#f0fdf4",
                color: "#16A34A",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px"
              }}>
                <Icon name="activity" style={{ width: "24px", height: "24px" }} />
              </div>
              <h3 style={{ fontFamily: "Poppins", fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>AI Outbreak Warnings</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.6" }}>
                Predictive algorithms process local dispense rates to anticipate seasonal dengue, malaria, or viral outbreaks, securing stocks before shortages strike.
              </p>
            </div>

            {/* Card 3 */}
            <div style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "32px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden"
            }} className="why-card">
              <div style={{
                backgroundColor: "#eff6ff",
                color: "#2563EB",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px"
              }}>
                <Icon name="shield-check" style={{ width: "24px", height: "24px" }} />
              </div>
              <h3 style={{ fontFamily: "Poppins", fontSize: "18px", fontWeight: 700, color: "#0f172a", marginBottom: "12px" }}>Anti-Pilferage QR Trail</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.6" }}>
                Every package is cryptographically locked with barcode verification. Creating an immutable audit record from district dispatch to the remote patient.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------ SECTION 5: HOW IT WORKS (WORKFLOW) ------------------ */}
      <section id="workflow" className="timeline-section" style={{ backgroundColor: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div className="section-container" style={{ maxWidth: "1480px", margin: "0 auto", padding: "0 24px" }}>
          <div className="section-header">
            <span className="pill-badge-primary">System Lifecycle</span>
            <h2>How ArogyaReach Operates</h2>
            <p>Review the end-to-end continuous flow from clinic prescription capture to last-mile arrival scan.</p>
          </div>

          <div className="horizontal-timeline-wrapper">
            <div className="timeline-scroll-container">
              <div className="flow-step">
                <div className="step-number">1</div>
                <div className="step-icon"><Icon name="edit" /></div>
                <h4>Prescription Entry</h4>
                <p>Pharmacists log drug issues offline via mobile or web portal.</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">2</div>
                <div className="step-icon"><Icon name="refresh-cw" /></div>
                <h4>Auto Cloud Sync</h4>
                <p>Local SQLite tables upload to AWS PostgreSQL when online.</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">3</div>
                <div className="step-icon"><Icon name="cpu" /></div>
                <h4>Nightly AI Run</h4>
                <p>ML models forecast local seasonal spikes (e.g. monsoonal malaria).</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">4</div>
                <div className="step-icon"><Icon name="bell" /></div>
                <h4>Smart Replenishment</h4>
                <p>Automated low stock drafts and expiry warning alerts are sent.</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">5</div>
                <div className="step-icon"><Icon name="clipboard-check" /></div>
                <h4>Indent Approved</h4>
                <p>Warehouse reviews and approves the digital indent ticket.</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">6</div>
                <div className="step-icon"><Icon name="barcode" /></div>
                <h4>QR-Verified Dispatch</h4>
                <p>Packages are scanned at warehouse gates, locking the chain-of-custody.</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">7</div>
                <div className="step-icon"><Icon name="route" /></div>
                <h4>Optimized Transit</h4>
                <p>Driver follows Google Maps optimized route with live GPS ETA.</p>
              </div>
              <div className="flow-arrow"><Icon name="chevron-right" /></div>

              <div className="flow-step">
                <div className="step-number">8</div>
                <div className="step-icon"><Icon name="shield-check" /></div>
                <h4>Arrival Receipt</h4>
                <p>Clinic in-charge scans QR code. Inventory updates instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
















      {/* ------------------ SECTION: FAQ (ACCORDION) ------------------ */}
      <section id="faq" className="faq-section" style={{ backgroundColor: "#f8fafc", padding: "80px 0", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div className="section-container" style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>
          <div className="section-header" style={{ marginBottom: "48px", textAlign: "center" }}>
            <span className="pill-badge-primary">FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p>Get answers to common questions about the ArogyaReach healthcare supply chain platform.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {faqItems.map((item, index) => (
              <div 
                key={index}
                style={{ 
                  backgroundColor: "#ffffff", 
                  borderRadius: "16px", 
                  border: "1px solid #e2e8f0", 
                  overflow: "hidden", 
                  boxShadow: "0 2px 8px rgba(0,0,0,0.01)",
                  transition: "all 0.2s ease"
                }}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "24px",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    outline: "none"
                  }}
                >
                  <span style={{ fontFamily: "Poppins", fontSize: "16px", fontWeight: 600, color: "#0f172a" }}>
                    {item.q}
                  </span>
                  <div style={{
                    transform: activeFaq === index ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                    color: activeFaq === index ? "#2563EB" : "#64748b"
                  }}>
                    <Icon name="chevron-down" />
                  </div>
                </button>
                
                {activeFaq === index && (
                  <div style={{ 
                    padding: "0 24px 24px 24px", 
                    fontSize: "14.5px", 
                    color: "#475569", 
                    lineHeight: "1.6",
                    borderTop: "1px solid #f1f5f9"
                  }}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------ FOOTER ------------------ */}
      <footer id="contact" className="landing-footer">
        <div className="footer-top">
          <div className="footer-brand-column">
            <div className="footer-logo">
              <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L4 14V24C4 35 12.3 43.4 24 46C35.7 43.4 44 35 44 24V14L24 4Z" fill="#2563EB" />
                <path d="M24 14V34" stroke="white" strokeWidth="5" strokeLinecap="round" />
                <path d="M14 24H34" stroke="white" strokeWidth="5" strokeLinecap="round" />
              </svg>
              <span>ArogyaReach</span>
            </div>
            <p>Smart Healthcare Logistics for Rural India • Digital Healthcare Supply Chain.</p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h5>Structure</h5>
              <a href="#home">Home</a>
              <a href="#workflow">Workflow</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="footer-col">
              <h5>Legal</h5>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Audit Records</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 ArogyaReach • Under National Health Mission Initiative.</p>
          <div className="footer-socials">
            <Icon name="globe" />
            <Icon name="activity" />
            <Icon name="shield-check" />
          </div>
        </div>
      </footer>

    </div>
  );
}
