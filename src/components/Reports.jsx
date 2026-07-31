import React, { useState } from 'react';
import Icon from './Icon.jsx';
import { REPORT_TYPES } from '../data/mockData.js';

export default function Reports({ triggerToast, hideHeader = false }) {
  const [selectedReportId, setSelectedReportId] = useState(REPORT_TYPES[0].id);

  const handleExportCSV = () => {
    const activeRep = REPORT_TYPES.find(r => r.id === selectedReportId);
    triggerToast("Report Exported", `${activeRep?.title || 'Report'} downloaded as CSV file.`, "success");
  };

  const handlePrintPDF = () => {
    const activeRep = REPORT_TYPES.find(r => r.id === selectedReportId);
    triggerToast("PDF Generation", `Print layout formatted for ${activeRep?.title || 'Report'}.`, "info");
  };

  // Dynamic Report Content Map
  const reportData = {
    inventory: {
      title: "Drug Inventory & Valuation Ledger",
      kpi1Title: "Total Drug Stock Valuation",
      kpi1Val: "₹1.07 Cr",
      kpi1Sub: "Across 33 DDW Warehouses",
      kpi1Color: "#0284c7",

      kpi2Title: "FEFO Monitored Batches",
      kpi2Val: "4,250 Batches",
      kpi2Sub: "100% Audit Tracked",
      kpi2Color: "#10b981",

      kpi3Title: "Wastage Reduction Rate",
      kpi3Val: "-28.4%",
      kpi3Sub: "AI FEFO Expiry Savings",
      kpi3Color: "#8b5cf6",

      categoryTitle: "Category Stock Valuation Ratio",
      categories: [
        { label: "Antibiotics (35%)", val: "₹42,500", color: "#10b981" },
        { label: "Analgesics (25%)", val: "₹18,200", color: "#0284c7" },
        { label: "Rehydration (20%)", val: "₹12,400", color: "#f59e0b" },
        { label: "Chronic Care (20%)", val: "₹34,100", color: "#8b5cf6" }
      ],

      auditRows: [
        { element: "Essential Drug Availability Rate", benchmark: "> 90.0% Target", score: "94.2%", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "FEFO Stock Redistribution Rate", benchmark: "> 15 Transferred/Mo", score: "24 Transferred", status: "Exceeds Target", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "ABC-VED Classification Accuracy", benchmark: "98.0% Accuracy", score: "99.4%", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "Warehouse Safety Buffer Reserves", benchmark: "30 Days Stock", score: "45 Days Stock", status: "SLA Compliant", badgeBg: "#e0f2fe", badgeColor: "#0284c7" }
      ]
    },

    fulfillment: {
      title: "Requisition Indent SLA & Delivery Turnaround",
      kpi1Title: "Indent SLA Fulfillment Rate",
      kpi1Val: "94.2%",
      kpi1Sub: "Target: > 90%",
      kpi1Color: "#10b981",

      kpi2Title: "Avg Dispatch Turnaround",
      kpi2Val: "22.4 Hours",
      kpi2Sub: "SLA Target: < 36 Hrs",
      kpi2Color: "#0284c7",

      kpi3Title: "Emergency Indent SLA",
      kpi3Val: "98.6%",
      kpi3Sub: "Dispatched < 6 Hours",
      kpi3Color: "#ef4444",

      categoryTitle: "Requisition Type Distribution",
      categories: [
        { label: "Emergency Outbreak Indents (40%)", val: "1,240 Requests", color: "#ef4444" },
        { label: "Regular Monthly Stock (35%)", val: "1,080 Requests", color: "#0284c7" },
        { label: "Monsoon Buffer Stocks (15%)", val: "465 Requests", color: "#10b981" },
        { label: "Inter-Facility Transfers (10%)", val: "310 Requests", color: "#8b5cf6" }
      ],

      auditRows: [
        { element: "DHO Approval Response Time", benchmark: "< 12 Hours", score: "4.8 Hours Avg", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "Warehouse Pick & Pack SLA", benchmark: "< 24 Hours", score: "14.2 Hours", status: "SLA Compliant", badgeBg: "#e0f2fe", badgeColor: "#0284c7" },
        { element: "Last-Mile Vehicle Dispatch SLA", benchmark: "< 6 Hours", score: "3.4 Hours", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "Indent Rejection & Query Rate", benchmark: "< 5.0%", score: "1.8%", status: "Exceeds Target", badgeBg: "#d1fae5", badgeColor: "#047857" }
      ]
    },

    logistics: {
      title: "Vehicle Telematics, Cold Chain & Proof-of-Delivery",
      kpi1Title: "Cold Chain Temp Compliance",
      kpi1Val: "99.1%",
      kpi1Sub: "2°C – 8°C Window Maintained",
      kpi1Color: "#0284c7",

      kpi2Title: "Active Fleet Vehicles",
      kpi2Val: "142 Vans",
      kpi2Sub: "Live Telematics GPS Tracked",
      kpi2Color: "#10b981",

      kpi3Title: "Digital POD Verification",
      kpi3Val: "99.8%",
      kpi3Sub: "OTP & Sign Verified",
      kpi3Color: "#7c3aed",

      categoryTitle: "Carrier Fleet Breakdown",
      categories: [
        { label: "Electric Vaccine Carriers (45%)", val: "64 Vans", color: "#10b981" },
        { label: "Refrigerated Cold Vans (30%)", val: "43 Vans", color: "#0284c7" },
        { label: "Standard Logistics Trucks (15%)", val: "21 Vans", color: "#f59e0b" },
        { label: "Drone Delivery Units (10%)", val: "14 Units", color: "#8b5cf6" }
      ],

      auditRows: [
        { element: "Cold Chain Sensor Maintenance", benchmark: "2.0°C – 8.0°C Continuous", score: "3.8°C Avg", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "AI GPS Route Deviation Rate", benchmark: "< 5.0%", score: "1.2% Deviations", status: "SLA Compliant", badgeBg: "#e0f2fe", badgeColor: "#0284c7" },
        { element: "Pharmacist Digital OTP Signature", benchmark: "100.0% Required", score: "99.8% Verified", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "Fleet Telematics Sensor Uptime", benchmark: "> 98.0%", score: "99.6% Uptime", status: "Exceeds Target", badgeBg: "#d1fae5", badgeColor: "#047857" }
      ]
    },

    disease: {
      title: "Disease Outbreak Correlation & Medicine Demand",
      kpi1Title: "Outbreak Supply Allocation",
      kpi1Val: "1,58,000 Units",
      kpi1Sub: "+14.2% Seasonal Allocation",
      kpi1Color: "#f59e0b",

      kpi2Title: "AI Demand Forecast Accuracy",
      kpi2Val: "96.4%",
      kpi2Sub: "ML Outbreak Accuracy",
      kpi2Color: "#10b981",

      kpi3Title: "Epidemic Prevention Savings",
      kpi3Val: "₹28.4 Lakhs",
      kpi3Sub: "Prevented Stockouts",
      kpi3Color: "#0284c7",

      categoryTitle: "Seasonal Disease Stock Allocation",
      categories: [
        { label: "Monsoon Dengue & Malaria (40%)", val: "63,200 Units", color: "#ef4444" },
        { label: "Seasonal Flu & Respiratory (30%)", val: "47,400 Units", color: "#0284c7" },
        { label: "Gastroenteritis & ORS (20%)", val: "31,600 Units", color: "#10b981" },
        { label: "Vector Prevention Supplies (10%)", val: "15,800 Units", color: "#8b5cf6" }
      ],

      auditRows: [
        { element: "AI Outbreak Prediction Model", benchmark: "> 90.0% Accuracy", score: "96.4% Accurate", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "Monsoon Emergency Pre-Stocking", benchmark: "100% High Risk PHCs", score: "98.4% Stocked", status: "SLA Compliant", badgeBg: "#e0f2fe", badgeColor: "#0284c7" },
        { element: "Epidemic Buffer Dispatch Time", benchmark: "< 24 Hours", score: "8.5 Hours", status: "Exceeds Target", badgeBg: "#d1fae5", badgeColor: "#047857" },
        { element: "Critical Drug Out-of-Stock Events", benchmark: "0 Incidents Allowed", score: "0 Incidents", status: "Optimal", badgeBg: "#d1fae5", badgeColor: "#047857" }
      ]
    }
  };

  const currentReport = reportData[selectedReportId] || reportData.inventory;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Module Header Banner */}
      {!hideHeader && (
        <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)", borderLeft: "5px solid #10b981" }}>
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", width: "100%" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}>📋</span>
                <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>System Reports & Analytics Engine</h2>
              </div>
              <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
                Stock Valuation, Delivery SLA Performance, Indent SLA & Medicine Consumption Audit Reports
              </p>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <button className="btn-secondary" style={{ padding: "10px 18px" }} onClick={handleExportCSV}>
                <Icon name="download" /> Export CSV
              </button>
              <button className="btn-primary" style={{ width: "auto", padding: "10px 20px" }} onClick={handlePrintPDF}>
                <Icon name="printer" /> Print PDF Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Type Selector Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
        {REPORT_TYPES.map((rep) => (
          <button
            key={rep.id}
            onClick={() => setSelectedReportId(rep.id)}
            style={{
              padding: "18px",
              borderRadius: "14px",
              border: selectedReportId === rep.id ? "2px solid #0284c7" : "1.5px solid #e2e8f0",
              backgroundColor: selectedReportId === rep.id ? "#f0f9ff" : "#ffffff",
              textAlign: "left",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: selectedReportId === rep.id ? "0 4px 12px rgba(2, 132, 199, 0.12)" : "none"
            }}
          >
            <div style={{ fontSize: "14px", fontWeight: "700", color: selectedReportId === rep.id ? "#0369a1" : "#0f172a" }}>
              {rep.title}
            </div>
            <p style={{ fontSize: "12px", color: "#64748b", marginTop: "6px", lineHeight: "1.4" }}>
              {rep.desc}
            </p>
          </button>
        ))}
      </div>

      {/* Dynamic KPI Highlights & Category Breakdown */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "20px" }}>
        
        {/* Dynamic Metric Cards */}
        <div className="portal-card" style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h4 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
              {currentReport.title}
            </h4>
            <span className="status-badge" style={{ backgroundColor: "#e0f2fe", color: "#0284c7", fontWeight: "700" }}>
              Live Audit Active
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#64748b" }}>{currentReport.kpi1Title}</span>
              <strong style={{ fontSize: "22px", color: currentReport.kpi1Color, display: "block", marginTop: "4px" }}>{currentReport.kpi1Val}</strong>
              <span style={{ fontSize: "11px", color: "#64748b" }}>{currentReport.kpi1Sub}</span>
            </div>

            <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#64748b" }}>{currentReport.kpi2Title}</span>
              <strong style={{ fontSize: "22px", color: currentReport.kpi2Color, display: "block", marginTop: "4px" }}>{currentReport.kpi2Val}</strong>
              <span style={{ fontSize: "11px", color: "#64748b" }}>{currentReport.kpi2Sub}</span>
            </div>

            <div style={{ backgroundColor: "#f8fafc", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#64748b" }}>{currentReport.kpi3Title}</span>
              <strong style={{ fontSize: "22px", color: currentReport.kpi3Color, display: "block", marginTop: "4px" }}>{currentReport.kpi3Val}</strong>
              <span style={{ fontSize: "11px", color: "#64748b" }}>{currentReport.kpi3Sub}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Category Ratio Breakdown */}
        <div className="portal-card" style={{ padding: "24px" }}>
          <h4 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", marginBottom: "16px" }}>
            {currentReport.categoryTitle}
          </h4>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <svg width="110" height="110" viewBox="0 0 42 42" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#f1f5f9" strokeWidth="6"></circle>
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke={currentReport.categories[0]?.color || "#10b981"} strokeWidth="6" strokeDasharray="35 65" strokeDashoffset="0"></circle>
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke={currentReport.categories[1]?.color || "#0284c7"} strokeWidth="6" strokeDasharray="25 75" strokeDashoffset="-35"></circle>
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke={currentReport.categories[2]?.color || "#f59e0b"} strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="-60"></circle>
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke={currentReport.categories[3]?.color || "#8b5cf6"} strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="-80"></circle>
            </svg>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {currentReport.categories.map((cat, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px" }}>
                  <span style={{ width: "10px", height: "10px", backgroundColor: cat.color, borderRadius: "3px" }}></span>
                  <span><strong>{cat.label}</strong> — {cat.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Report Detailed Audit Table */}
      <div className="portal-card" style={{ padding: 0 }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <h4 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a" }}>
            Detailed Audit Ledger — {currentReport.title}
          </h4>
          <div style={{ display: "flex", gap: "10px" }}>
            <button className="btn-secondary" style={{ padding: "6px 14px", fontSize: "12px" }} onClick={handleExportCSV}>
              <Icon name="download" /> Export CSV
            </button>
            <button className="btn-primary" style={{ padding: "6px 14px", fontSize: "12px" }} onClick={handlePrintPDF}>
              <Icon name="printer" /> Print PDF
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="indent-table">
            <thead>
              <tr>
                <th>Reporting Element</th>
                <th>Reference Benchmark</th>
                <th>Current Logged Score</th>
                <th>Compliance Status</th>
              </tr>
            </thead>
            <tbody>
              {currentReport.auditRows.map((row, idx) => (
                <tr key={idx}>
                  <td><strong style={{ color: "#0f172a" }}>{row.element}</strong></td>
                  <td style={{ fontSize: "13px", color: "#475569" }}>{row.benchmark}</td>
                  <td style={{ fontSize: "13.5px", fontWeight: "700", color: "#0f172a" }}>{row.score}</td>
                  <td>
                    <span className="status-badge" style={{ backgroundColor: row.badgeBg, color: row.badgeColor, fontWeight: "700" }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
