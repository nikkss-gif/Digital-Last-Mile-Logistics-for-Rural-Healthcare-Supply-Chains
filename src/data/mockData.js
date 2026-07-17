// --- RELATIVE DATE HELPERS ---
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

// Dynamic Year/Month for ID Prefix
const currentYear = new Date().getFullYear();
const currentMonth = String(new Date().getMonth() + 1).padStart(2, '0');
export const ID_PREFIX = `IND-${currentYear}-${currentMonth}-`;

// --- MEDICINE MASTER DATA ---
export const INITIAL_MEDICINES = [
  { id: "M01", name: "Paracetamol 500mg", category: "Analgesics", stock: 120, unit: "Tablets", shelf: "Rack A-1", minLevel: 40, maxLevel: 200 },
  { id: "M02", name: "Amoxicillin 250mg", category: "Antibiotics", stock: 45, unit: "Capsules", shelf: "Rack A-3", minLevel: 50, maxLevel: 250 },
  { id: "M03", name: "ORS Powder", category: "Rehydration", stock: 80, unit: "Sachets", shelf: "Rack B-2", minLevel: 100, maxLevel: 500 },
  { id: "M04", name: "Ibuprofen 400mg", category: "Analgesics", stock: 10, unit: "Tablets", shelf: "Rack A-2", minLevel: 30, maxLevel: 150 },
  { id: "M05", name: "Metformin 500mg", category: "Chronic Care", stock: 350, unit: "Tablets", shelf: "Rack C-1", minLevel: 100, maxLevel: 500 },
  { id: "M06", name: "Amlodipine 5mg", category: "Chronic Care", stock: 15, unit: "Tablets", shelf: "Rack C-2", minLevel: 50, maxLevel: 250 },
  { id: "M07", name: "Cetirizine 10mg", category: "Analgesics", stock: 90, unit: "Tablets", shelf: "Rack B-1", minLevel: 30, maxLevel: 150 },
  { id: "M08", name: "Azithromycin 500mg", category: "Antibiotics", stock: 0, unit: "Tablets", shelf: "Rack A-4", minLevel: 40, maxLevel: 200 },
  { id: "M09", name: "Zinc Sulphate", category: "Chronic Care", stock: 200, unit: "Tablets", shelf: "Rack B-3", minLevel: 50, maxLevel: 250 },
  { id: "M10", name: "Pantoprazole 40mg", category: "Chronic Care", stock: 65, unit: "Tablets", shelf: "Rack D-1", minLevel: 40, maxLevel: 200 },
  { id: "M11", name: "Albendazole 400mg", category: "Chronic Care", stock: 30, unit: "Tablets", shelf: "Rack D-2", minLevel: 20, maxLevel: 100 },
  { id: "M12", name: "Oral Rehydration Salts", category: "Rehydration", stock: 150, unit: "Sachets", shelf: "Rack B-2", minLevel: 60, maxLevel: 300 }
];

// --- SEED INDENTS DATA ---
export const SEEDED_INDENTS = [
  {
    id: `${ID_PREFIX}0012`,
    date: formatDateToString(getDateAgo(0, 2, 30)),
    rawDate: getDateAgo(0, 2, 30),
    medicines: [
      { name: "Paracetamol 500mg", qty: 50, approvedQty: 0, unit: "Tablets" },
      { name: "Amoxicillin 250mg", qty: 30, approvedQty: 0, unit: "Capsules" },
      { name: "ORS Powder", qty: 100, approvedQty: 0, unit: "Sachets" },
      { name: "Ibuprofen 400mg", qty: 6, approvedQty: 0, unit: "Tablets" }
    ],
    status: "Pending",
    approvedBy: "—",
    remarks: "Regular monthly stock replenishment.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(0, 2, 30)) }
    ]
  },
  {
    id: `${ID_PREFIX}0011`,
    date: formatDateToString(getDateAgo(1, 4, 15)),
    rawDate: getDateAgo(1, 4, 15),
    medicines: [
      { name: "Metformin 500mg", qty: 50, approvedQty: 50, unit: "Tablets" },
      { name: "Amlodipine 5mg", qty: 30, approvedQty: 30, unit: "Tablets" },
      { name: "Cetirizine 10mg", qty: 16, approvedQty: 16, unit: "Tablets" }
    ],
    status: "Approved",
    approvedBy: "Warehouse Jaipur",
    approvalDate: formatDateToString(getDateAgo(0, 18, 0)),
    remarks: "Required for chronic patient outreach camp next week.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(1, 4, 15)) },
      { title: "Approved", desc: "Approved by Dr. Anil Kumar (Warehouse Jaipur Manager).", time: formatDateToString(getDateAgo(0, 18, 0)) }
    ]
  },
  {
    id: `${ID_PREFIX}0010`,
    date: formatDateToString(getDateAgo(2, 6, 20)),
    rawDate: getDateAgo(2, 6, 20),
    medicines: [
      { name: "Azithromycin 500mg", qty: 40, approvedQty: 40, unit: "Tablets" },
      { name: "ORS Powder", qty: 20, approvedQty: 20, unit: "Sachets" },
      { name: "Zinc Sulphate", qty: 12, approvedQty: 12, unit: "Tablets" }
    ],
    status: "Dispatched",
    approvedBy: "Warehouse Jaipur",
    approvalDate: formatDateToString(getDateAgo(1, 20, 0)),
    dispatchDate: formatDateToString(getDateAgo(0, 22, 0)),
    remarks: "Pediatric clinic supply shortage.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(2, 6, 20)) },
      { title: "Approved", desc: "Approved by Dr. Anil Kumar (Warehouse Jaipur Manager).", time: formatDateToString(getDateAgo(1, 20, 0)) },
      { title: "Dispatched", desc: "Dispatched via Last-Mile Carrier Van #RJ-14-GA-5623.", time: formatDateToString(getDateAgo(0, 22, 0)) }
    ]
  },
  {
    id: `${ID_PREFIX}0009`,
    date: formatDateToString(getDateAgo(3, 8, 45)),
    rawDate: getDateAgo(3, 8, 45),
    medicines: [
      { name: "Ibuprofen 400mg", qty: 100, approvedQty: 0, unit: "Tablets" },
      { name: "Paracetamol 500mg", qty: 40, approvedQty: 0, unit: "Tablets" },
      { name: "Amoxicillin 250mg", qty: 10, approvedQty: 0, unit: "Capsules" }
    ],
    status: "Rejected",
    approvedBy: "Warehouse Jaipur",
    approvalDate: formatDateToString(getDateAgo(2, 10, 0)),
    remarks: "Requested quantities exceed quarterly buffer stock budget guidelines.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(3, 8, 45)) },
      { title: "Rejected", desc: "Rejected by Warehouse Jaipur. Reason: Budget threshold violation.", time: formatDateToString(getDateAgo(2, 10, 0)) }
    ]
  },
  {
    id: `${ID_PREFIX}0008`,
    date: formatDateToString(getDateAgo(4, 10, 10)),
    rawDate: getDateAgo(4, 10, 10),
    medicines: [
      { name: "ORS Powder", qty: 50, approvedQty: 50, unit: "Sachets" },
      { name: "Zinc Sulphate", qty: 24, approvedQty: 24, unit: "Tablets" },
      { name: "Cetirizine 10mg", qty: 10, approvedQty: 10, unit: "Tablets" }
    ],
    status: "Approved",
    approvedBy: "Warehouse Jaipur",
    approvalDate: formatDateToString(getDateAgo(3, 12, 0)),
    remarks: "Stock replenishment for monsoon season.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(4, 10, 10)) },
      { title: "Approved", desc: "Approved by Dr. Anil Kumar.", time: formatDateToString(getDateAgo(3, 12, 0)) }
    ]
  },
  {
    id: `${ID_PREFIX}0007`,
    date: formatDateToString(getDateAgo(5, 9, 0)),
    rawDate: getDateAgo(5, 9, 0),
    medicines: [
      { name: "Paracetamol 500mg", qty: 40, approvedQty: 40, unit: "Tablets" },
      { name: "Ibuprofen 400mg", qty: 20, approvedQty: 20, unit: "Tablets" }
    ],
    status: "Dispatched",
    approvedBy: "Warehouse Jaipur",
    approvalDate: formatDateToString(getDateAgo(4, 11, 0)),
    dispatchDate: formatDateToString(getDateAgo(3, 10, 30)),
    remarks: "General stock.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(5, 9, 0)) },
      { title: "Approved", desc: "Approved by Warehouse Jaipur.", time: formatDateToString(getDateAgo(4, 11, 0)) },
      { title: "Dispatched", desc: "Dispatched via local supply network.", time: formatDateToString(getDateAgo(3, 10, 30)) }
    ]
  },
  {
    id: `${ID_PREFIX}0006`,
    date: formatDateToString(getDateAgo(6, 15, 30)),
    rawDate: getDateAgo(6, 15, 30),
    medicines: [
      { name: "Amoxicillin 250mg", qty: 40, approvedQty: 0, unit: "Capsules" },
      { name: "Azithromycin 500mg", qty: 32, approvedQty: 0, unit: "Tablets" }
    ],
    status: "Pending",
    approvedBy: "—",
    remarks: "Anti-infectives replenishment.",
    history: [
      { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: formatDateToString(getDateAgo(6, 15, 30)) }
    ]
  }
];

// Seed remaining elements dynamically to match dashboard counts (to make UI look populated!)
const seedPool = [
  ...Array(3).fill("Pending"),
  ...Array(16).fill("Approved"),
  ...Array(1).fill("Rejected"),
  ...Array(13).fill("Dispatched")
];

let countTracker = 5;
export const INITIAL_INDENTS = [...SEEDED_INDENTS];

seedPool.forEach((status, idx) => {
  countTracker--;
  const idStr = `${ID_PREFIX}000${countTracker > 0 ? countTracker : '0' + Math.abs(countTracker)}`;
  const daysAgo = 7 + Math.floor(idx * 0.7);
  const hoursAgo = Math.floor(Math.random() * 24);
  const minutesAgo = Math.floor(Math.random() * 60);
  const itemRawDate = getDateAgo(daysAgo, hoursAgo, minutesAgo);
  const dateStr = formatDateToString(itemRawDate);

  const medCount = Math.floor(Math.random() * 3) + 1;
  const meds = [];
  for (let i = 0; i < medCount; i++) {
    const medInfo = INITIAL_MEDICINES[Math.floor(Math.random() * INITIAL_MEDICINES.length)];
    const qty = (Math.floor(Math.random() * 8) + 1) * 10;
    meds.push({
      name: medInfo.name,
      qty: qty,
      approvedQty: status === "Approved" || status === "Dispatched" ? qty : 0,
      unit: medInfo.unit
    });
  }

  const historyList = [
    { title: "Indent Created", desc: "Pharmacist Ritu Sharma raised indent requisition.", time: dateStr }
  ];

  let approver = "—";
  let approvalDateStr = "—";
  if (status === "Approved" || status === "Dispatched" || status === "Rejected") {
    approver = "Warehouse Jaipur";
    const appDate = new Date(itemRawDate);
    appDate.setHours(appDate.getHours() + 18);
    approvalDateStr = formatDateToString(appDate);
    historyList.push({
      title: status === "Rejected" ? "Rejected" : "Approved",
      desc: status === "Rejected" ? "Rejected due to stock quota limits." : "Approved by Dr. Anil Kumar.",
      time: approvalDateStr
    });
  }

  if (status === "Dispatched") {
    const dispDate = new Date(itemRawDate);
    dispDate.setHours(dispDate.getHours() + 30);
    const dispDateStr = formatDateToString(dispDate);
    historyList.push({
      title: "Dispatched",
      desc: "Dispatched via Last-Mile Logistics Partner.",
      time: dispDateStr
    });
  }

  INITIAL_INDENTS.push({
    id: idStr,
    date: dateStr,
    rawDate: itemRawDate,
    medicines: meds,
    status: status,
    approvedBy: approver,
    approvalDate: approvalDateStr,
    remarks: "System generated seed stock replenishment.",
    history: historyList
  });
});
