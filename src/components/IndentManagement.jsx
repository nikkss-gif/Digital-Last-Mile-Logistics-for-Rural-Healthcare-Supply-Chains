import React, { useState, useMemo, useEffect } from 'react';
import Icon from './Icon.jsx';

export default function IndentManagement({
  indents,
  currentTab,
  setCurrentTab,
  counters,
  setCreateModalOpen,
  setActiveDetailId,
  setDetailModalOpen,
  triggerToast
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortField, setSortField] = useState("rawDate");
  const [sortAscending, setSortAscending] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const filteredAndSortedRows = useMemo(() => {
    let list = [...indents];

    if (currentTab !== "all") {
      if (currentTab === "pending") {
        list = list.filter(item => item.status === "Pending");
      } else if (currentTab === "approved") {
        list = list.filter(item => item.status === "Approved");
      } else if (currentTab === "rejected") {
        list = list.filter(item => item.status === "Rejected");
      } else if (currentTab === "dispatched") {
        list = list.filter(item => item.status === "Dispatched");
      }
    }

    const now = new Date();
    if (dateFilter === "today") {
      const todayStr = now.toDateString();
      list = list.filter(item => new Date(item.rawDate).toDateString() === todayStr);
    } else if (dateFilter === "week") {
      const diff = now.getDate() - now.getDay() + (now.getDay() === 0 ? -6 : 1);
      const startOfWeek = new Date(now.setDate(diff));
      startOfWeek.setHours(0, 0, 0, 0);
      list = list.filter(item => new Date(item.rawDate) >= startOfWeek);
    } else if (dateFilter === "month") {
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      list = list.filter(item => new Date(item.rawDate) >= startOfMonth);
    }

    if (searchTerm.trim()) {
      const s = searchTerm.toLowerCase().trim();
      list = list.filter(item => {
        const idMatch = item.id.toLowerCase().includes(s);
        const approverMatch = item.approvedBy.toLowerCase().includes(s);
        const medsMatch = item.medicines.some(m => m.name.toLowerCase().includes(s));
        return idMatch || approverMatch || medsMatch;
      });
    }

    list.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (sortField === "id") {
        valA = parseInt(a.id.split("-").pop()) || 0;
        valB = parseInt(b.id.split("-").pop()) || 0;
      }
      if (valA < valB) return sortAscending ? -1 : 1;
      if (valA > valB) return sortAscending ? 1 : -1;
      return 0;
    });

    return list;
  }, [indents, currentTab, dateFilter, searchTerm, sortField, sortAscending]);

  const totalRecords = filteredAndSortedRows.length;
  const totalPages = Math.ceil(totalRecords / pageSize) || 1;

  const paginatedRows = useMemo(() => {
    let page = currentPage;
    if (page > totalPages) page = totalPages;
    const start = (page - 1) * pageSize;
    return filteredAndSortedRows.slice(start, start + pageSize);
  }, [filteredAndSortedRows, currentPage, totalPages]);

  useEffect(() => {
    setCurrentPage(1);
  }, [currentTab, dateFilter, searchTerm]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>📋</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Facility Indent Requisitions Console</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Manage Drug Requisitions, Approval Workflows & Warehouse Dispatch Authorizations
            </p>
          </div>

          <button className="btn-primary" style={{ width: "auto" }} onClick={() => setCreateModalOpen(true)}>
            <Icon name="plus-circle" /> Create New Indent
          </button>
        </div>
      </div>

      <div className="portal-card" style={{ padding: 0 }}>
        <div className="portal-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px" }}>
          <div className="tabs-container">
            <button className={`tab-btn ${currentTab === "all" ? "active" : ""}`} onClick={() => setCurrentTab("all")}>All Indents</button>
            <button className={`tab-btn ${currentTab === "pending" ? "active" : ""}`} onClick={() => setCurrentTab("pending")}>
              Pending <span className="tab-badge warning">{counters.pending}</span>
            </button>
            <button className={`tab-btn ${currentTab === "approved" ? "active" : ""}`} onClick={() => setCurrentTab("approved")}>
              Approved <span className="tab-badge success">{counters.approved}</span>
            </button>
            <button className={`tab-btn ${currentTab === "rejected" ? "active" : ""}`} onClick={() => setCurrentTab("rejected")}>
              Rejected <span className="tab-badge danger">{counters.rejected}</span>
            </button>
            <button className={`tab-btn ${currentTab === "dispatched" ? "active" : ""}`} onClick={() => setCurrentTab("dispatched")}>
              Dispatched <span className="tab-badge primary">{counters.received + counters.dispatched}</span>
            </button>
          </div>
        </div>

        <div className="table-controls">
          <div className="search-box">
            <Icon name="search" />
            <input 
              type="text" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              placeholder="Search by Indent ID, Medicine, Approved By..." 
            />
          </div>
          <div className="filters-row">
            <div className="select-wrapper">
              <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
            <button className="btn-secondary" onClick={() => triggerToast("Export Success", "Indent records exported to CSV.", "success")}>
              <Icon name="download" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="indent-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => { setSortField("id"); setSortAscending(!sortAscending); }}>
                  Indent ID <Icon name={sortField === "id" ? (sortAscending ? "arrow-up" : "arrow-down") : "arrow-up-down"} />
                </th>
                <th className="sortable" onClick={() => { setSortField("rawDate"); setSortAscending(!sortAscending); }}>
                  Date <Icon name={sortField === "rawDate" ? (sortAscending ? "arrow-up" : "arrow-down") : "arrow-up-down"} />
                </th>
                <th>Requested Medicines</th>
                <th style={{ textAlign: "center" }}>Total Items</th>
                <th style={{ textAlign: "center" }}>Total Quantity</th>
                <th>Status</th>
                <th>Approved By</th>
                <th style={{ textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRows.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "48px", color: "var(--text-mute)" }}>
                    <Icon name="inbox" style={{ width: "48px", height: "48px", marginBottom: "12px", display: "inline-block", color: "#cbd5e1" }} />
                    <p style={{ fontSize: "14px", fontWeight: 500 }}>No matching indents found</p>
                  </td>
                </tr>
              ) : (
                paginatedRows.map(row => {
                  const medSummary = row.medicines.map(m => m.name).join(", ");
                  const totalQty = row.medicines.reduce((sum, m) => sum + m.qty, 0);

                  return (
                    <tr key={row.id}>
                      <td className="td-id">{row.id}</td>
                      <td className="td-date">{row.date}</td>
                      <td className="td-medicines" title={medSummary}>{medSummary}</td>
                      <td className="td-items">{row.medicines.length}</td>
                      <td className="td-qty">{totalQty} Units</td>
                      <td>
                        <span className={`status-badge ${row.status.toLowerCase()}`}>{row.status}</span>
                      </td>
                      <td style={{ fontSize: "12.5px" }}>{row.approvedBy}</td>
                      <td style={{ textAlign: "right" }}>
                        <button className="btn-action-view" onClick={() => { setActiveDetailId(row.id); setDetailModalOpen(true); }}>
                          <Icon name="eye" />
                          <span>Details</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="table-pagination-footer">
          <div className="pagination-info">
            Showing {totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, totalRecords)} of {totalRecords} entries
          </div>
          <div className="pagination-controls">
            <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
              <Icon name="chevron-left" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
              <button key={pageNum} className={`page-btn ${currentPage === pageNum ? 'active' : ''}`} onClick={() => setCurrentPage(pageNum)}>
                {pageNum}
              </button>
            ))}
            <button className="page-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>
              <Icon name="chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
