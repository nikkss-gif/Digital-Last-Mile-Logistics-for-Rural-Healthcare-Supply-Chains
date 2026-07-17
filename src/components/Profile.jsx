import React from 'react';
import Icon from './Icon.jsx';

export default function Profile({ triggerToast }) {
  const handleSaveProfile = (e) => {
    e.preventDefault();
    triggerToast("Profile Updated", "Pharmacist details updated successfully.", "success");
  };

  return (
    <div className="profile-view-container">
      <div className="profile-avatar-card">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150" alt="Pharmacist" className="profile-avatar-circle" />
        <h3>Ritu Sharma</h3>
        <p>Chief Pharmacist • PHC Kalyanpur</p>
        <button className="profile-upload-btn" onClick={() => triggerToast("Avatar Sync", "Image uploader mock triggered.", "info")}>
          Update Avatar
        </button>
      </div>

      <div className="portal-card" style={{ padding: "28px" }}>
        <div className="overview-card-header">
          <h4>Edit Pharmacist Credentials</h4>
        </div>
        
        <form onSubmit={handleSaveProfile}>
          <div className="profile-info-grid">
            <div className="form-group">
              <label>Full Employee Name</label>
              <input type="text" className="form-control" defaultValue="Ritu Sharma" required />
            </div>
            <div className="form-group">
              <label>Designation Title</label>
              <input type="text" className="form-control" defaultValue="Chief Pharmacist" required />
            </div>
            <div className="form-group">
              <label>Registration Number (Pharmacy Council)</label>
              <input type="text" className="form-control" defaultValue="PCI-RJ-2019-94812" readOnly />
            </div>
            <div className="form-group">
              <label>Contact Phone</label>
              <input type="tel" className="form-control" defaultValue="+91 98273 10423" required />
            </div>
            <div className="form-group">
              <label>Official Email Address</label>
              <input type="email" className="form-control" defaultValue="r.sharma@health.rajasthan.gov.in" required />
            </div>
            <div className="form-group">
              <label>Preferred Communication Language</label>
              <select className="form-control" defaultValue="English">
                <option value="Hindi">Hindi</option>
                <option value="English">English</option>
                <option value="Rajasthani">Rajasthani</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn-primary" style={{ width: "fit-content", marginTop: "24px" }}>
            <Icon name="save" />
            <span>Save Profile Details</span>
          </button>
        </form>
      </div>
    </div>
  );
}
