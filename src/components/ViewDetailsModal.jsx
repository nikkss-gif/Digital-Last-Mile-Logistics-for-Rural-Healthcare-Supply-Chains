import React from 'react';
import Icon from './Icon.jsx';

export default function ViewDetailsModal({ item, facilityName, onClose, onCancelIndent, triggerToast }) {
  const totalUnits = item.medicines.reduce((sum, m) => sum + m.qty, 0);
  
  const handlePrint = () => {
    triggerToast("Requisition Printed", `Invoice printed for Indent ${item.id}`, "success");
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card detail-modal">
        <div className="modal-header">
          <div className="title-section">
            <div className={`status-indicator-badge status-badge ${item.status.toLowerCase()}`}>{item.status}</div>
            <div>
              <h3>{item.id}</h3>
              <p>Raised by <span>{facilityName}</span> on <span>{item.date}</span></p>
            </div>
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose}><Icon name="x" /></button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            
            {/* Timeline Status */}
            <div className="detail-sidebar-timeline">
              <h4>Timeline Status</h4>
              <div className="timeline">
                <div className="timeline-item active">
                  <div className="timeline-dot"></div>
                  <div className="timeline-info">
                    <div className="timeline-title">Indent Requisition Raised</div>
                    <div className="timeline-desc">Raised by pharmacist Ritu Sharma.</div>
                    <div className="timeline-time">{item.date}</div>
                  </div>
                </div>

                {item.status === "Pending" ? (
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-info">
                      <div className="timeline-title">Awaiting Approval</div>
                      <div className="timeline-desc">Assigned to Warehouse Manager.</div>
                      <div className="timeline-time">—</div>
                    </div>
                  </div>
                ) : item.status === "Rejected" ? (
                  <div className="timeline-item rejected">
                    <div className="timeline-dot"></div>
                    <div className="timeline-info">
                      <div className="timeline-title">Requisition Rejected</div>
                      <div className="timeline-desc">Rejected due to buffer threshold quota.</div>
                      <div className="timeline-time">{item.approvalDate}</div>
                    </div>
                  </div>
                ) : (
                  <div className="timeline-item active">
                    <div className="timeline-dot"></div>
                    <div className="timeline-info">
                      <div className="timeline-title">Approved by Central Warehouse</div>
                      <div className="timeline-desc">Approved by Dr. Anil Kumar.</div>
                      <div className="timeline-time">{item.approvalDate}</div>
                    </div>
                  </div>
                )}

                {item.status === "Dispatched" ? (
                  <div className="timeline-item dispatched">
                    <div className="timeline-dot"></div>
                    <div className="timeline-info">
                      <div className="timeline-title">Supply Dispatched</div>
                      <div className="timeline-desc">Transit via cold chain carrier.</div>
                      <div className="timeline-time">{item.dispatchDate || item.approvalDate}</div>
                    </div>
                  </div>
                ) : (
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-info">
                      <div className="timeline-title">{item.status === "Pending" ? "Awaiting Dispatch" : "Processing Dispatch"}</div>
                      <div className="timeline-desc">{item.status === "Pending" ? "Pending approval verification" : "Consolidation in progress"}</div>
                      <div className="timeline-time">—</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Items lists */}
            <div className="detail-main-content">
              <div className="metadata-cards">
                <div className="meta-card">
                  <span className="meta-label">Total Unique Items</span>
                  <strong>{item.medicines.length}</strong>
                </div>
                <div className="meta-card">
                  <span className="meta-label">Total Units Requested</span>
                  <strong>{totalUnits} Units</strong>
                </div>
                <div className="meta-card">
                  <span className="meta-label">Approved By Authority</span>
                  <strong>{item.approvedBy}</strong>
                </div>
              </div>

              <h4>Requisitioned Items List</h4>
              <div className="table-responsive">
                <table className="detail-items-table">
                  <thead>
                    <tr>
                      <th>Medicine Description</th>
                      <th className="text-right">Requested Qty</th>
                      <th className="text-right">Approved Qty</th>
                      <th>Packaging Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.medicines.map((m, idx) => (
                      <tr key={idx}>
                        <td><strong>{m.name}</strong></td>
                        <td className="text-right">{m.qty}</td>
                        <td className="text-right">
                          {item.status === "Pending" ? "—" : (item.status === "Rejected" ? "0" : m.approvedQty)}
                        </td>
                        <td>{m.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="remarks-box">
                <h5>Pharmacist Remarks:</h5>
                <p>{item.remarks || "No remarks provided."}</p>
              </div>
            </div>

          </div>
        </div>

        <div className="modal-footer justify-between">
          <div className="footer-action-left">
            {item.status === "Pending" && (
              <button className="btn-danger-outline" onClick={() => onCancelIndent(item.id)}>
                <Icon name="trash-2" /> Cancel Indent
              </button>
            )}
          </div>
          <div>
            <button type="button" className="btn-secondary" onClick={onClose}>Close Details</button>
            <button type="button" className="btn-primary" style={{ width: "auto", display: "inline-flex" }} onClick={handlePrint}>
              <Icon name="printer" /> Print Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
