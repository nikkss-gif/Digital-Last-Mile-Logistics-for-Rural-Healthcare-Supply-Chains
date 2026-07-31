import React from 'react';
import Icon from './Icon.jsx';

export default function NotificationsModal({ notifications, setNotifications, onClose, triggerToast }) {
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    triggerToast("Notifications Cleared", "All alerts marked as read.", "info");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="modal-overlay active" onClick={onClose} style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "540px",
          width: "90%",
          padding: 0,
          borderRadius: "16px",
          backgroundColor: "#FFFFFF",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)",
          border: "1px solid #E2E8F0",
          overflow: "hidden"
        }}
      >
        
        {/* Simple Clean Header */}
        <div style={{
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #F1F5F9"
        }}>
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0F172A", margin: 0 }}>
              System Alerts
            </h3>
            <span style={{ fontSize: "12px", color: "#64748B", marginTop: "2px", display: "block" }}>
              {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2563EB",
                  fontWeight: "600",
                  fontSize: "12px",
                  cursor: "pointer",
                  padding: "4px 8px"
                }}
              >
                Mark all read
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              title="Close"
              style={{
                background: "#F8FAFC",
                border: "none",
                color: "#64748B",
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Icon name="x" style={{ width: "16px", height: "16px" }} />
            </button>
          </div>
        </div>

        {/* Simple Clean Notifications List */}
        <div className="modal-body" style={{ maxHeight: "420px", overflowY: "auto", padding: "16px 24px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {notifications.map(n => {
            let dotColor = "#2563EB";
            if (n.type === "Low Stock") dotColor = "#EF4444";
            else if (n.type === "Expiry Alert") dotColor = "#F59E0B";
            else if (n.type === "Order Update") dotColor = "#10B981";

            return (
              <div
                key={n.id}
                style={{
                  backgroundColor: n.read ? "#FFFFFF" : "#F8FAFC",
                  border: "1px solid #F1F5F9",
                  borderRadius: "12px",
                  padding: "14px 16px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start"
                }}
              >
                <span style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: dotColor,
                  marginTop: "6px",
                  flexShrink: 0
                }} />

                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: dotColor, textTransform: "uppercase" }}>
                      {n.type}
                    </span>
                    <span style={{ fontSize: "11px", color: "#94A3B8" }}>{n.time}</span>
                  </div>

                  <h4 style={{ fontSize: "13.5px", fontWeight: "600", color: "#0F172A", margin: "4px 0 2px 0" }}>
                    {n.title}
                  </h4>
                  <p style={{ fontSize: "12px", color: "#64748B", margin: 0, lineHeight: "1.4" }}>
                    {n.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
