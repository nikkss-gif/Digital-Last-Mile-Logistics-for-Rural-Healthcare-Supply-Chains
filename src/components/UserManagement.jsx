import React, { useState, useMemo, useCallback } from 'react';
import Icon from './Icon.jsx';
import { INITIAL_ADMIN_USERS } from '../data/mockData.js';

export default function UserManagement({ triggerToast }) {
  const [users, setUsers] = useState(INITIAL_ADMIN_USERS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "RMSCL Admin",
    facility: "RMSCL HQ Jaipur",
    district: "State Level",
    status: "Active"
  });

  const rolesList = [
    "RMSCL Admin",
    "DDW Admin",
    "District Health Officer",
    "Warehouse Manager",
    "PHC Pharmacist"
  ];

  const getRoleBadgeStyle = useCallback((role) => {
    switch (role) {
      case "RMSCL Admin":
        return { bg: "#e0f2fe", color: "#0369a1" };
      case "DDW Admin":
        return { bg: "#ede9fe", color: "#6d28d9" };
      case "District Health Officer":
        return { bg: "#d1fae5", color: "#047857" };
      case "Warehouse Manager":
        return { bg: "#fef3c7", color: "#b45309" };
      default:
        return { bg: "#f1f5f9", color: "#475569" };
    }
  }, []);

  const handleOpenAddModal = useCallback(() => {
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      role: "RMSCL Admin",
      facility: "RMSCL HQ Jaipur",
      district: "State Level",
      status: "Active"
    });
    setIsModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      facility: user.facility,
      district: user.district,
      status: user.status
    });
    setIsModalOpen(true);
  }, []);

  const handleSaveUser = useCallback((e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
      triggerToast("User Record Updated", `${formData.name} updated successfully.`, "success");
    } else {
      const newUser = {
        id: `USR-00${users.length + 1}`,
        ...formData,
        lastLogin: "Just Now"
      };
      setUsers(prev => [newUser, ...prev]);
      triggerToast("User Added", `${formData.name} created under ${formData.role} role.`, "success");
    }
    setIsModalOpen(false);
  }, [editingUser, formData, users.length, triggerToast]);

  const handleResetPassword = useCallback((user) => {
    triggerToast("Password Reset Initiated", `Reset link sent to ${user.email}`, "warning");
  }, [triggerToast]);

  const filteredUsers = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return users.filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term);
      const matchesRole = selectedRoleFilter === "All" || u.role === selectedRoleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, selectedRoleFilter]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="portal-card" style={{ padding: "24px", background: "linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)", borderLeft: "5px solid #0284c7" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>👥</span>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Admin User Management</h2>
            </div>
            <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "6px" }}>
              Operational Admin Users: RMSCL Admin, DDW Admin, District Health Officer & Warehouse Manager
            </p>
          </div>
          <button className="btn-primary" style={{ width: "auto", padding: "10px 20px" }} onClick={handleOpenAddModal}>
            <Icon name="plus-circle" /> Add Operational User
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="portal-card" style={{ padding: "16px 24px", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <div className="search-box" style={{ maxWidth: "380px", margin: 0 }}>
          <Icon name="search" />
          <input
            type="text"
            placeholder="Search user by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748b" }}>Role Filter:</span>
          <div className="select-wrapper">
            <select
              value={selectedRoleFilter}
              onChange={(e) => setSelectedRoleFilter(e.target.value)}
            >
              <option value="All">All Operational Roles ({users.length})</option>
              {rolesList.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="portal-card" style={{ padding: "0" }}>
        <div className="table-responsive">
          <table className="indent-table">
            <thead>
              <tr>
                <th>User Details</th>
                <th>Assigned Role</th>
                <th>Facility Scope</th>
                <th>Status</th>
                <th>Last Active</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                    No user accounts match the search filters.
                  </td>
                </tr>
              ) : (
                filteredUsers.map(user => {
                  const roleStyle = getRoleBadgeStyle(user.role);
                  return (
                    <tr key={user.id}>
                      <td>
                        <div>
                          <strong style={{ fontSize: "14px", color: "#0f172a", display: "block" }}>{user.name}</strong>
                          <span style={{ fontSize: "12px", color: "#64748b" }}>{user.email} • <code style={{ color: "#0284c7" }}>{user.id}</code></span>
                        </div>
                      </td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: roleStyle.bg, color: roleStyle.color, fontWeight: "700" }}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <strong style={{ fontSize: "13px", color: "#334155" }}>{user.facility}</strong>
                        <div style={{ fontSize: "11px", color: "#64748b" }}>Scope: {user.district}</div>
                      </td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: user.status === "Active" ? "#d1fae5" : "#fee2e2", color: user.status === "Active" ? "#047857" : "#ef4444" }}>
                          ● {user.status}
                        </span>
                      </td>
                      <td style={{ fontSize: "12.5px", color: "#64748b" }}>{user.lastLogin}</td>
                      <td style={{ textAlign: "right" }}>
                        <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                          <button className="btn-action-view" onClick={() => handleOpenEditModal(user)}>
                            <Icon name="edit" /> Edit
                          </button>
                          <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: "12px", color: "#b45309" }} onClick={() => handleResetPassword(user)}>
                            <Icon name="key" /> Reset Pass
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {isModalOpen && (
        <div className="modal-overlay active">
          <div className="modal-card" style={{ maxWidth: "540px" }}>
            <div className="modal-header">
              <div className="title-section">
                <Icon name="user" className="header-icon" />
                <div>
                  <h3>{editingUser ? `Edit User (${editingUser.id})` : "Add Operational Admin User"}</h3>
                  <p>Configure role permissions, facility scope & access credentials</p>
                </div>
              </div>
              <button className="btn-close-modal" onClick={() => setIsModalOpen(false)}>
                <Icon name="x" />
              </button>
            </div>
            <form onSubmit={handleSaveUser}>
              <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Alok Mathur"
                  />
                </div>

                <div className="form-group">
                  <label>Official Email Address</label>
                  <input
                    type="email"
                    required
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. user@rmscl.gov.in"
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div className="form-group">
                    <label>Assign Operational Role</label>
                    <div className="select-wrapper">
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        {rolesList.map(r => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Status</label>
                    <div className="select-wrapper">
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        style={{ width: "100%" }}
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div className="form-group">
                    <label>Assigned Facility</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.facility}
                      onChange={(e) => setFormData({ ...formData, facility: e.target.value })}
                      placeholder="e.g. Jaipur Central DDW"
                    />
                  </div>

                  <div className="form-group">
                    <label>District / Scope</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      placeholder="e.g. Jaipur Rural"
                    />
                  </div>
                </div>
              </div>
              <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ width: "auto" }}>Save User Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
