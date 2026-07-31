// --- SWASTHSETU DIGITAL LAST-MILE LOGISTICS DATA ---

export function getDateAgo(daysAgo, hoursAgo = 0, minutesAgo = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  date.setMinutes(date.getMinutes() - minutesAgo);
  return date;
}

export function formatDateToString(date) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true
  }).format(date).replace(',', '');
}

export function formatDateOnly(date) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  }).format(date);
}

const currentYear = new Date().getFullYear();
const currentMonth = String(new Date().getMonth() + 1).padStart(2, '0');
export const ID_PREFIX = `IND-${currentYear}-${currentMonth}-`;
export const ORD_PREFIX = `ORD-${currentYear}-${currentMonth}-`;

// --- USER ROLES DEFINITION (Operational Admin Roles) ---
export const USER_ROLES = [
  { id: "RMSCL_ADMIN", name: "RMSCL Admin", designation: "State Procurement Admin", facility: "RMSCL HQ Jaipur", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120", scope: "State Operational Admin" },
  { id: "DDW_ADMIN", name: "DDW Admin", designation: "Central Warehouse Admin", facility: "Jaipur Central DDW", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=120", scope: "District Operational Admin" },
  { id: "DHO_ADMIN", name: "District Health Officer", designation: "District Chief Medical Officer", facility: "District Health Office Jaipur", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=120", scope: "District Monitoring Admin" },
  { id: "WH_MANAGER", name: "Warehouse Manager", designation: "Logistics & Fleet In-Charge", facility: "Central DDW Logistics Hub", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120", scope: "Warehouse Operational Admin" },
  { id: "PHC_PHARM", name: "PHC Pharmacist", designation: "Pharmacist In-Charge", facility: "PHC Kalyanpur", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120", scope: "Primary Level" },
  { id: "CHC_PHARM", name: "CHC Pharmacist", designation: "Senior Pharmacist", facility: "CHC Chomu", avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120", scope: "Block Level" }
];

// --- INITIAL ADMIN USERS ---
export const INITIAL_ADMIN_USERS = [
  { id: "USR-001", name: "Dr. Alok Mathur", email: "alok.mathur@rmscl.gov.in", role: "RMSCL Admin", facility: "RMSCL HQ Jaipur", district: "State Level", status: "Active", lastLogin: "Today, 09:30 AM" },
  { id: "USR-002", name: "Vikram Rathore", email: "vikram.r@ddw.jaipur.gov.in", role: "DDW Admin", facility: "Jaipur Central DDW", district: "Jaipur", status: "Active", lastLogin: "Today, 10:15 AM" },
  { id: "USR-003", name: "Dr. Sunita Meena", email: "dho.jaipur@health.gov.in", role: "District Health Officer", facility: "District Health Office Jaipur", district: "Jaipur Rural", status: "Active", lastLogin: "Yesterday, 04:45 PM" },
  { id: "USR-004", name: "Rajesh Sharma", email: "rajesh.s@ddw.jaipur.gov.in", role: "Warehouse Manager", facility: "Jaipur Central DDW", district: "Jaipur", status: "Active", lastLogin: "Today, 08:00 AM" },
  { id: "USR-005", name: "Ritu Sharma", email: "ritu.s@phc.kalyanpur.gov.in", role: "PHC Pharmacist", facility: "PHC Kalyanpur", district: "Jaipur Rural", status: "Active", lastLogin: "Today, 11:20 AM" }
];

// --- INITIAL WAREHOUSES MASTER ---
export const INITIAL_WAREHOUSES = [
  { id: "WH-JPR-01", name: "Jaipur Central DDW", code: "DDW-JPR-01", district: "Jaipur", address: "VKI Industrial Area Zone 4, Jaipur", manager: "Vikram Rathore", phone: "+91 98290-44321", totalCapacity: 50000, currentStock: 38500, status: "Active", coldChainUnits: 8, totalVehicles: 6 },
  { id: "WH-JDH-02", name: "Jodhpur Regional DDW", code: "DDW-JDH-02", district: "Jodhpur", address: "Basni Industrial Phase 2, Jodhpur", manager: "K. L. Verma", phone: "+91 94141-88900", totalCapacity: 40000, currentStock: 31000, status: "Active", coldChainUnits: 6, totalVehicles: 4 },
  { id: "WH-UDP-03", name: "Udaipur South DDW", code: "DDW-UDP-03", district: "Udaipur", address: "Mewar Industrial Area, Udaipur", manager: "Anita Sen", phone: "+91 97852-11443", totalCapacity: 35000, currentStock: 29800, status: "Maintenance", coldChainUnits: 4, totalVehicles: 3 },
  { id: "WH-KTA-04", name: "Kota Sub-Division DDW", code: "DDW-KTA-04", district: "Kota", address: "Ranpur Industrial Zone, Kota", manager: "Ramesh Meena", phone: "+91 94133-77221", totalCapacity: 30000, currentStock: 24000, status: "Active", coldChainUnits: 5, totalVehicles: 3 },
  { id: "WH-BKN-05", name: "Bikaner North DDW", code: "DDW-BKN-05", district: "Bikaner", address: "Bichhwal Industrial Area, Bikaner", manager: "Suresh Yadav", phone: "+91 98285-66778", totalCapacity: 25000, currentStock: 18200, status: "Active", coldChainUnits: 3, totalVehicles: 2 }
];

// --- AI ROUTE MONITORING DATA ---
export const AI_ROUTE_MONITORING_DATA = [
  {
    id: "RTE-101",
    shipmentNo: "ORD-2026-07-9921",
    vehicleNo: "RJ-14-CC-1092",
    driverName: "Ram Singh",
    driverPhone: "+91 98290-11234",
    suggestedRoute: "Jaipur DDW ➔ NH-48 Express ➔ Chomu Bypass ➔ Kalyanpur PHC (42 km, 55 mins)",
    driverRoute: "Jaipur DDW ➔ State Hwy 11 (Traffic Congestion) ➔ Kalyanpur PHC (48 km, 80 mins)",
    eta: "4:30 PM (Delay: +25 mins)",
    distanceCovered: "32 km / 48 km",
    deviationDetected: true,
    deviationReason: "Driver took State Hwy 11 detour due to unannounced road blockage near Amer Fort.",
    speedAvg: "38 km/h",
    coldChainStatus: "Optimal (3.8°C)",
    status: "Active Route Deviation Alert"
  },
  {
    id: "RTE-102",
    shipmentNo: "ORD-2026-07-9918",
    vehicleNo: "RJ-14-EV-8821",
    driverName: "Suresh Kumar",
    driverPhone: "+91 94140-55421",
    suggestedRoute: "Jaipur DDW ➔ Ring Road ➔ Tonk Road CHC (28 km, 35 mins)",
    driverRoute: "Jaipur DDW ➔ Ring Road ➔ Tonk Road CHC (28 km, 35 mins)",
    eta: "5:15 PM (On Schedule)",
    distanceCovered: "14 km / 28 km",
    deviationDetected: false,
    deviationReason: "None - Strict compliance with AI Suggested Optimal Route.",
    speedAvg: "45 km/h",
    coldChainStatus: "Optimal (4.1°C)",
    status: "On Optimal Route"
  }
];

// --- DISTRICT-WISE INVENTORY STOCK METRICS ---
export const DISTRICT_STOCK_DATA = [
  { district: "Jaipur", totalWarehouses: 1, totalHealthCentres: 48, totalStockValue: "₹4.82 Cr", totalStockUnits: "4,85,000", stockHealth: "94% Optimal", criticalDeficits: 2 },
  { district: "Jodhpur", totalWarehouses: 1, totalHealthCentres: 36, totalStockValue: "₹3.65 Cr", totalStockUnits: "3,62,000", stockHealth: "91% Optimal", criticalDeficits: 1 },
  { district: "Udaipur", totalWarehouses: 1, totalHealthCentres: 29, totalStockValue: "₹2.98 Cr", totalStockUnits: "2,94,000", stockHealth: "86% Seasonal Alert", criticalDeficits: 4 },
  { district: "Kota", totalWarehouses: 1, totalHealthCentres: 24, totalStockValue: "₹2.41 Cr", totalStockUnits: "2,41,000", stockHealth: "96% Optimal", criticalDeficits: 0 },
  { district: "Bikaner", totalWarehouses: 1, totalHealthCentres: 20, totalStockValue: "₹1.95 Cr", totalStockUnits: "1,98,000", stockHealth: "88% Buffer Low", criticalDeficits: 3 }
];


// --- MEDICINE MASTER DATA ---
export const INITIAL_MEDICINES = [
  { id: "M01", name: "Paracetamol 500mg", category: "Analgesics & Antipyretics", batchNo: "PCM-2026-09", expDate: "2026-11-15", stock: 1450, unit: "Tablets", shelf: "Rack A-1", minLevel: 300, maxLevel: 3000, unitPrice: 1.2, fefoPriority: "Medium" },
  { id: "M02", name: "Amoxicillin 250mg", category: "Antibiotics", batchNo: "AMX-2026-04", expDate: "2026-08-20", stock: 180, unit: "Capsules", shelf: "Rack A-3", minLevel: 250, maxLevel: 1500, unitPrice: 4.5, fefoPriority: "High (Near Expiry)" },
  { id: "M03", name: "ORS Powder (21.8g)", category: "Rehydration & Electrolytes", batchNo: "ORS-2026-11", expDate: "2027-05-10", stock: 820, unit: "Sachets", shelf: "Rack B-2", minLevel: 400, maxLevel: 4000, unitPrice: 5.0, fefoPriority: "Optimal" },
  { id: "M04", name: "Ibuprofen 400mg", category: "Analgesics & Anti-inflammatory", batchNo: "IBU-2026-02", expDate: "2026-08-12", stock: 65, unit: "Tablets", shelf: "Rack A-2", minLevel: 150, maxLevel: 1000, unitPrice: 2.1, fefoPriority: "Critical (Low Stock & Near Expiry)" },
  { id: "M05", name: "Metformin 500mg", category: "Chronic Care (Diabetes)", batchNo: "MET-2026-14", expDate: "2027-09-30", stock: 2400, unit: "Tablets", shelf: "Rack C-1", minLevel: 500, maxLevel: 5000, unitPrice: 1.8, fefoPriority: "Optimal" },
  { id: "M06", name: "Amlodipine 5mg", category: "Chronic Care (Hypertension)", batchNo: "AML-2026-08", expDate: "2027-01-25", stock: 95, unit: "Tablets", shelf: "Rack C-2", minLevel: 200, maxLevel: 2000, unitPrice: 1.5, fefoPriority: "High (Low Stock)" },
  { id: "M07", name: "Cetirizine 10mg", category: "Antihistamines", batchNo: "CET-2026-03", expDate: "2026-09-05", stock: 680, unit: "Tablets", shelf: "Rack B-1", minLevel: 200, maxLevel: 2000, unitPrice: 0.9, fefoPriority: "Medium" },
  { id: "M08", name: "Azithromycin 500mg", category: "Antibiotics", batchNo: "AZI-2026-01", expDate: "2026-08-18", stock: 25, unit: "Tablets", shelf: "Rack A-4", minLevel: 100, maxLevel: 1000, unitPrice: 12.0, fefoPriority: "Critical (Out of Stock Alert)" },
  { id: "M09", name: "Zinc Sulphate 20mg", category: "Pediatric & Supplements", batchNo: "ZNC-2026-06", expDate: "2027-03-14", stock: 1200, unit: "Tablets", shelf: "Rack B-3", minLevel: 300, maxLevel: 2500, unitPrice: 1.1, fefoPriority: "Optimal" },
  { id: "M10", name: "Pantoprazole 40mg", category: "Gastrointestinal", batchNo: "PAN-2026-10", expDate: "2027-06-30", stock: 540, unit: "Tablets", shelf: "Rack D-1", minLevel: 200, maxLevel: 1500, unitPrice: 3.2, fefoPriority: "Optimal" },
  { id: "M11", name: "Albendazole 400mg", category: "Deworming", batchNo: "ALB-2026-07", expDate: "2026-12-10", stock: 320, unit: "Tablets", shelf: "Rack D-2", minLevel: 100, maxLevel: 800, unitPrice: 4.0, fefoPriority: "Medium" },
  { id: "M12", name: "Salbutamol Inhaler 100mcg", category: "Respiratory", batchNo: "SAL-2026-05", expDate: "2027-04-20", stock: 140, unit: "Units", shelf: "Rack E-1", minLevel: 80, maxLevel: 500, unitPrice: 85.0, fefoPriority: "Optimal" }
];

// --- STOCK HISTORY / AUDIT LOG ---
export const STOCK_HISTORY_LOGS = [
  { id: "LOG-901", date: formatDateToString(getDateAgo(0, 3, 10)), medicineName: "Paracetamol 500mg", type: "Stock Inward", qty: "+500", batchNo: "PCM-2026-09", user: "Store Keeper", reason: "Received from District Warehouse Jaipur" },
  { id: "LOG-902", date: formatDateToString(getDateAgo(1, 6, 20)), medicineName: "ORS Powder (21.8g)", type: "Dispensed", qty: "-120", batchNo: "ORS-2026-11", user: "PHC Pharmacist", reason: "OPD Outpatient Distribution" },
  { id: "LOG-903", date: formatDateToString(getDateAgo(2, 2, 45)), medicineName: "Azithromycin 500mg", type: "Adjustment", qty: "-5", batchNo: "AZI-2026-01", user: "Store Keeper", reason: "Damaged packaging in transit write-off" },
  { id: "LOG-904", date: formatDateToString(getDateAgo(3, 8, 15)), medicineName: "Metformin 500mg", type: "Stock Inward", qty: "+1000", batchNo: "MET-2026-14", user: "DDW Manager", reason: "RMSCL Direct Batch Supply Arrival" }
];
export const INITIAL_STOCK_HISTORY = STOCK_HISTORY_LOGS;

// --- SMART INDENTS & ORDERS (AMAZON-STYLE ORDER TRACKING WORKFLOW) ---
export const INITIAL_INDENTS = [
  {
    id: `${ID_PREFIX}0012`,
    orderNo: `${ORD_PREFIX}9921`,
    facility: "PHC Kalyanpur",
    district: "Jaipur Rural",
    roleOrigin: "PHC Pharmacist",
    date: formatDateToString(getDateAgo(0, 2, 30)),
    status: "In Transit",
    trackingStep: 5,
    vehicleNo: "RJ-14-CC-1092 (Cold Chain Express)",
    driverName: "Ram Singh",
    driverPhone: "+91 98290-11234",
    eta: "Today, 4:30 PM (2.5 hrs away)",
    temperature: "3.8 °C (Normal Cold Chain)",
    aiSuggested: true,
    aiReason: "Based on 30-day consumption rate of 35 tabs/day + monsoon surge buffer.",
    medicines: [
      { id: "M01", name: "Paracetamol 500mg", requestedQty: 500, approvedQty: 500, unit: "Tablets", unitPrice: 1.2 },
      { id: "M02", name: "Amoxicillin 250mg", requestedQty: 300, approvedQty: 250, unit: "Capsules", unitPrice: 4.5 },
      { id: "M03", name: "ORS Powder (21.8g)", requestedQty: 400, approvedQty: 400, unit: "Sachets", unitPrice: 5.0 }
    ],
    approvedBy: "DDW Manager (Jaipur Central)",
    remarks: "Regular monthly stock replenishment with AI seasonal surge recommendation.",
    trackingTimeline: [
      { title: "Order Created", desc: "Indent requisition submitted by Pharmacist Ritu Sharma.", time: formatDateToString(getDateAgo(1, 8, 0)), done: true },
      { title: "Approved", desc: "Approved by Jaipur District Drug Warehouse Officer.", time: formatDateToString(getDateAgo(0, 18, 0)), done: true },
      { title: "Packed", desc: "Packed at Jaipur DDW Bay #4 with Barcode verification & Cold-chain gel pack.", time: formatDateToString(getDateAgo(0, 10, 0)), done: true },
      { title: "Dispatched", desc: "Dispatched in Carrier Truck RJ-14-CC-1092.", time: formatDateToString(getDateAgo(0, 6, 0)), done: true },
      { title: "In Transit", desc: "Live GPS Tracking active. En route to PHC Kalyanpur.", time: formatDateToString(getDateAgo(0, 2, 30)), done: true },
      { title: "Delivered", desc: "Awaiting POD & Temperature Verification at Destination PHC.", time: "Estimated 4:30 PM", done: false }
    ]
  },
  {
    id: `${ID_PREFIX}0011`,
    orderNo: `${ORD_PREFIX}9918`,
    facility: "CHC Chomu",
    district: "Jaipur Rural",
    roleOrigin: "CHC Pharmacist",
    date: formatDateToString(getDateAgo(1, 4, 15)),
    status: "Approved",
    trackingStep: 2,
    vehicleNo: "Pending Vehicle Assignment",
    driverName: "Unassigned",
    driverPhone: "—",
    eta: "Tomorrow Morning",
    temperature: "Monitoring Ready",
    aiSuggested: true,
    aiReason: "High diabetic outreach camp forecast in Chomu block.",
    medicines: [
      { id: "M05", name: "Metformin 500mg", requestedQty: 1000, approvedQty: 1000, unit: "Tablets", unitPrice: 1.8 },
      { id: "M06", name: "Amlodipine 5mg", requestedQty: 500, approvedQty: 500, unit: "Tablets", unitPrice: 1.5 },
      { id: "M07", name: "Cetirizine 10mg", requestedQty: 400, approvedQty: 400, unit: "Tablets", unitPrice: 0.9 }
    ],
    approvedBy: "RMSCL Nodal Officer",
    remarks: "Required for chronic patient outreach camp next week.",
    trackingTimeline: [
      { title: "Order Created", desc: "Indent requisition submitted by CHC Chomu.", time: formatDateToString(getDateAgo(1, 4, 15)), done: true },
      { title: "Approved", desc: "Approved by RMSCL State Nodal Officer.", time: formatDateToString(getDateAgo(0, 16, 0)), done: true },
      { title: "Packed", desc: "Warehouse Storekeeper notified for bin pick-up.", time: "In Progress", done: false },
      { title: "Dispatched", desc: "Logistics schedule queued.", time: "Pending", done: false },
      { title: "In Transit", desc: "Route mapping pending.", time: "Pending", done: false },
      { title: "Delivered", desc: "Final receipt.", time: "Pending", done: false }
    ]
  },
  {
    id: `${ID_PREFIX}0010`,
    orderNo: `${ORD_PREFIX}9905`,
    facility: "District Hospital Jaipur",
    district: "Jaipur Urban",
    roleOrigin: "Hospital Pharmacist",
    date: formatDateToString(getDateAgo(2, 6, 20)),
    status: "Delivered",
    trackingStep: 6,
    vehicleNo: "RJ-14-EV-8821",
    driverName: "Suresh Kumar",
    driverPhone: "+91 94140-55421",
    eta: "Delivered on 26 Jul",
    temperature: "4.1 °C (Compliant)",
    aiSuggested: false,
    aiReason: "Emergency anti-infective buffer request.",
    medicines: [
      { id: "M08", name: "Azithromycin 500mg", requestedQty: 200, approvedQty: 200, unit: "Tablets", unitPrice: 12.0 },
      { id: "M03", name: "ORS Powder (21.8g)", requestedQty: 500, approvedQty: 500, unit: "Sachets", unitPrice: 5.0 },
      { id: "M09", name: "Zinc Sulphate 20mg", requestedQty: 300, approvedQty: 300, unit: "Tablets", unitPrice: 1.1 }
    ],
    approvedBy: "DDW Manager (Jaipur Central)",
    remarks: "Pediatric ward urgent stock fulfillment.",
    trackingTimeline: [
      { title: "Order Created", desc: "Emergency Indent raised.", time: formatDateToString(getDateAgo(3, 10, 0)), done: true },
      { title: "Approved", desc: "Fast-track approved by DDW Jaipur.", time: formatDateToString(getDateAgo(2, 22, 0)), done: true },
      { title: "Packed", desc: "Packed & Sealed at DDW Dispatch Zone 1.", time: formatDateToString(getDateAgo(2, 18, 0)), done: true },
      { title: "Dispatched", desc: "Dispatched via Express Carrier.", time: formatDateToString(getDateAgo(2, 14, 0)), done: true },
      { title: "In Transit", desc: "Temperature logged at 4.1 °C.", time: formatDateToString(getDateAgo(2, 8, 0)), done: true },
      { title: "Delivered", desc: "Received and POD signed by Chief Pharmacist.", time: formatDateToString(getDateAgo(2, 6, 20)), done: true }
    ]
  }
];

// --- DELIVERY MANAGEMENT (FLEET & DISPATCH CONTROL) ---
export const FLEET_VEHICLES = [
  { id: "VEH-101", registration: "RJ-14-CC-1092", type: "Refrigerated Cold-Chain Van", capacity: "1.5 Tons", driver: "Ram Singh", phone: "+91 98290-11234", status: "Active in Transit", activeOrder: `${ORD_PREFIX}9921`, currentTemp: "3.8 °C", route: "DDW Jaipur ➔ CHC Chomu ➔ PHC Kalyanpur", eta: "4:30 PM" },
  { id: "VEH-102", registration: "RJ-14-EV-8821", type: "Electric Cargo Van", capacity: "800 Kg", driver: "Suresh Kumar", phone: "+91 94140-55421", status: "Available at DDW", activeOrder: "None", currentTemp: "4.1 °C", route: "Standby", eta: "Ready for Dispatch" },
  { id: "VEH-103", registration: "RJ-14-GA-5623", type: "Medium Logistics Truck", capacity: "3.0 Tons", driver: "Mahesh Kumar", phone: "+91 97851-99201", status: "Loading at Bay 2", activeOrder: `${ORD_PREFIX}9885`, currentTemp: "4.0 °C", route: "DDW Jaipur ➔ PHC Amer ➔ PHC Govindgarh", eta: "Tomorrow 11:00 AM" }
];
export const DELIVERY_FLEET = FLEET_VEHICLES;

// --- AI DEMAND PREDICTION DATA ---
export const AI_DEMAND_FORECAST = {
  districtSummary: [
    { district: "Jaipur", totalDemand: "48,500 units", trend: "+14% High Demand", topCategory: "Analgesics & ORS", riskLevel: "Moderate Risk" },
    { district: "Jodhpur", totalDemand: "36,200 units", trend: "+8% Steady", topCategory: "Chronic Care (Metformin)", riskLevel: "Low Risk" },
    { district: "Udaipur", totalDemand: "29,400 units", trend: "+22% Outbreak Risk", topCategory: "Anti-Malarials & ORS", riskLevel: "High Seasonal Surge" },
    { district: "Kota", totalDemand: "24,100 units", trend: "+5% Normal", topCategory: "Respiratory Inhalers", riskLevel: "Optimal Stock" },
    { district: "Bikaner", totalDemand: "19,800 units", trend: "+12% Moderate", topCategory: "Antibiotics", riskLevel: "Low Stock Alert" }
  ],
  seasonalOutbreakForecast: [
    {
      disease: "Monsoon Dengue & Diarrheal Outbreak",
      months: "July – September",
      impactLevel: "Severe Surge Expected (+35%)",
      recommendedMeds: [
        { name: "ORS Powder (21.8g)", currentStock: "820 Sachets", predictedDemand: "2,500 Sachets", status: "Stock Deficit Expected in 12 days", action: "Auto-Requisition Triggered" },
        { name: "Paracetamol 500mg", currentStock: "1450 Tabs", predictedDemand: "3,000 Tabs", status: "Buffer Adequate for 18 days", action: "Monitor Weekly" },
        { name: "Zinc Sulphate 20mg", currentStock: "1200 Tabs", predictedDemand: "1,800 Tabs", status: "Optimal", action: "Standard Reorder" }
      ]
    },
    {
      disease: "Winter Bronchitis & Respiratory Surge",
      months: "November – February",
      impactLevel: "Moderate Surge (+20%)",
      recommendedMeds: [
        { name: "Salbutamol Inhaler 100mcg", currentStock: "140 Units", predictedDemand: "450 Units", status: "Low Stock Alert", action: "Raise Indent Now" },
        { name: "Azithromycin 500mg", currentStock: "25 Tabs", predictedDemand: "600 Tabs", status: "Critical Shortage", action: "Immediate RMSCL Procurement" }
      ]
    }
  ],
  phcBreakdown: [
    { phc: "PHC Kalyanpur", populationCovered: "28,000", monthlyAvg: "3,400 units", predictedNextMonth: "4,100 units (+20%)", surgeReason: "Waterborne infection surge during heavy rainfall" },
    { phc: "PHC Govindgarh", populationCovered: "22,500", monthlyAvg: "2,800 units", predictedNextMonth: "3,200 units (+14%)", surgeReason: "Seasonal viral fever cases" },
    { phc: "CHC Chomu", populationCovered: "85,000", monthlyAvg: "11,200 units", predictedNextMonth: "12,800 units (+14%)", surgeReason: "High NCD / Diabetes outpatient clinic influx" },
    { phc: "District Hospital Jaipur", populationCovered: "320,000", monthlyAvg: "38,000 units", predictedNextMonth: "42,500 units (+11%)", surgeReason: "Referral hospital emergency admissions" }
  ]
};

// --- FEFO EXPIRY MANAGEMENT & REDISTRIBUTION RECOMMENDATIONS ---
export const FEFO_REDISTRIBUTION_SUGGESTIONS = [
  {
    id: "REDIST-01",
    medicineName: "Amoxicillin 250mg",
    batchNo: "AMX-2026-04",
    expDate: "2026-08-20",
    daysToExpiry: 23,
    surplusFacility: "PHC Kalyanpur",
    surplusQty: 120,
    targetFacility: "District Hospital Jaipur (Pediatric OPD)",
    reason: "PHC Kalyanpur has low consumption rate (3 caps/day). Target Hospital consumes 40 caps/day. Transfer prevents drug expiration loss!",
    savingsValue: "₹540.00",
    status: "Recommendation Active"
  },
  {
    id: "REDIST-02",
    medicineName: "Ibuprofen 400mg",
    batchNo: "IBU-2026-02",
    expDate: "2026-08-12",
    daysToExpiry: 15,
    surplusFacility: "PHC Govindgarh",
    surplusQty: 80,
    targetFacility: "CHC Chomu (Trauma & Emergency)",
    reason: "Govindgarh facility stock near expiration date. Emergency ward at CHC Chomu will consume full stock within 4 days.",
    savingsValue: "₹168.00",
    status: "Recommendation Active"
  }
];

// --- REPORTS TEMPLATES ---
export const REPORT_TYPES = [
  { id: "stock_valuation", title: "Drug Inventory & Valuation Report", desc: "Detailed stock breakdown by category, batch, expiry, and total financial value." },
  { id: "indent_fulfillment", title: "Indent Fulfillment & SLA Performance", desc: "Analysis of average approval time, dispatch SLA compliance, and fulfillment ratios." },
  { id: "delivery_coldchain", title: "Logistics Cold-Chain & POD Report", desc: "Temperature compliance logs, driver transit times, and delivery proof records." },
  { id: "consumption_patterns", title: "Disease & Medicine Consumption Report", desc: "Monthly usage trends, seasonal disease correlation, and AI forecasting accuracy." }
];

// --- NOTIFICATIONS DATA ---
export const NOTIFICATIONS_DATA = [
  { id: "N01", type: "Low Stock", title: "Critical Stock Deficit: Azithromycin 500mg", desc: "Only 25 tablets remaining in PHC Kalyanpur ledger (Buffer Min: 100).", time: "10 mins ago", read: false },
  { id: "N02", type: "Expiry Alert", title: "FEFO Alert: Ibuprofen 400mg (Batch IBU-2026-02)", desc: "Stock expiring in 15 days. AI Redistribution recommended to CHC Chomu.", time: "1 hour ago", read: false },
  { id: "N03", type: "Order Update", title: "Order #ORD-2026-07-9921 Dispatched", desc: "Refrigerated Carrier RJ-14-CC-1092 in transit. ETA: 4:30 PM.", time: "2 hours ago", read: false },
  { id: "N04", type: "Delivery Delay", title: "Cold Chain Status Normal", desc: "Carrier temperature logged at optimal 3.8 °C.", time: "5 hours ago", read: true }
];
