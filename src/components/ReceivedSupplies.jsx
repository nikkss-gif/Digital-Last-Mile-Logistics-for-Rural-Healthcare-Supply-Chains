import React from 'react';
import Icon from './Icon.jsx';

export default function ReceivedSupplies({ receivedSupplies, setVerifyReceiptItem }) {
  return (
    <div className="portal-card">
      <div className="portal-header">
        <h4 style={{ fontWeight: 700, fontSize: "15px", color: "var(--text-main)" }}>Shipments Ledger (Jaipur WH Depot)</h4>
      </div>

      <div className="table-responsive">
        <table className="indent-table">
          <thead>
            <tr>
              <th>Shipment ID</th>
              <th>Origin Depot</th>
              <th>Matched Indent</th>
              <th>Delivery Date</th>
              <th>Unique Medicines</th>
              <th>Transit Status</th>
              <th>Verification Action</th>
            </tr>
          </thead>
          <tbody>
            {receivedSupplies.map(ship => {
              const medsLabel = ship.medicines.map(m => `${m.name} (${m.qty})`).join(", ");
              return (
                <tr key={ship.id}>
                  <td className="td-id">{ship.id}</td>
                  <td><strong>{ship.source}</strong></td>
                  <td>{ship.indentId}</td>
                  <td>{ship.date}</td>
                  <td title={medsLabel} style={{ maxWidth: "250px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {medsLabel}
                  </td>
                  <td>
                    <span className={`status-badge ${ship.status === "Verified" ? "approved" : "pending"}`}>
                      {ship.status === "Verified" ? "Received & Verified" : "Awaiting Check"}
                    </span>
                  </td>
                  <td>
                    {ship.status === "Pending Verification" || ship.status === "Shipped" ? (
                      <button className="btn-action-view" onClick={() => setVerifyReceiptItem(ship)}>
                        <Icon name="clipboard-check" />
                        <span>Verify Receipt</span>
                      </button>
                    ) : (
                      <span style={{ fontSize: "12.5px", color: "var(--text-mute)", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px" }}>
                        <Icon name="check-square" style={{ width: "14px", height: "14px", color: "var(--secondary)" }} />
                        Inventory Added
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
