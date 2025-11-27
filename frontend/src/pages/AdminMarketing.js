import React from 'react';
import { Plus, Tag, Mail, TrendingUp } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';

const mockCampaigns = [
  { id: 1, name: 'Back to School Sale', type: 'discount', status: 'active', reach: 1250, conversions: 45 },
  { id: 2, name: 'New Customer Welcome', type: 'email', status: 'active', reach: 892, conversions: 28 },
  { id: 3, name: 'Summer Learning Bundle', type: 'discount', status: 'paused', reach: 2100, conversions: 67 }
];

const mockDiscounts = [
  { code: 'SCHOOL2025', discount: '20%', uses: 145, limit: 500, expires: '2025-09-30' },
  { code: 'WELCOME10', discount: '10%', uses: 89, limit: null, expires: null },
  { code: 'BUNDLE50', discount: '₹50', uses: 34, limit: 200, expires: '2025-08-31' }
];

const AdminMarketing = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Marketing & Campaigns</h1>
            <p className="admin-page-subtitle">Manage promotions and marketing activities</p>
          </div>
          <div className="admin-header-actions">
            <button className="admin-btn-primary">
              <Plus size={16} />
              New Campaign
            </button>
          </div>
        </div>

        {/* Active Campaigns */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Active Campaigns</h2>
          </div>
          <div className="admin-card-body">
            <div className="campaigns-list">
              {mockCampaigns.map(campaign => (
                <div key={campaign.id} className="campaign-card">
                  <div className="campaign-header">
                    <div className="campaign-icon">
                      {campaign.type === 'discount' ? <Tag size={20} /> : <Mail size={20} />}
                    </div>
                    <div className="campaign-info">
                      <h3 className="campaign-name">{campaign.name}</h3>
                      <span className={`campaign-status status-${campaign.status}`}>{campaign.status}</span>
                    </div>
                  </div>
                  <div className="campaign-stats">
                    <div className="stat-item">
                      <span className="stat-label">Reach</span>
                      <span className="stat-value">{campaign.reach.toLocaleString()}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Conversions</span>
                      <span className="stat-value">{campaign.conversions}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Rate</span>
                      <span className="stat-value">{((campaign.conversions / campaign.reach) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Discount Codes */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Discount Codes</h2>
            <button className="admin-btn-secondary">
              <Plus size={16} />
              Create Code
            </button>
          </div>
          <div className="admin-card-body">
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Discount</th>
                    <th>Uses</th>
                    <th>Limit</th>
                    <th>Expires</th>
                  </tr>
                </thead>
                <tbody>
                  {mockDiscounts.map((discount, i) => (
                    <tr key={i}>
                      <td>
                        <code className="discount-code">{discount.code}</code>
                      </td>
                      <td>
                        <span className="discount-value">{discount.discount}</span>
                      </td>
                      <td>
                        <span>{discount.uses} uses</span>
                      </td>
                      <td>
                        <span>{discount.limit ? `${discount.limit} max` : 'Unlimited'}</span>
                      </td>
                      <td>
                        <span className="order-date">{discount.expires || 'No expiry'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminMarketing;
