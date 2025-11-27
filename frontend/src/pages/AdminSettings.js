import React, { useState } from 'react';
import { Save } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Settings</h1>
            <p className="admin-page-subtitle">Configure your admin panel</p>
          </div>
          <div className="admin-header-actions">
            <button className="admin-btn-primary">
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>

        {/* Settings Tabs */}
        <div className="settings-container">
          <div className="settings-tabs">
            <button 
              className={`settings-tab ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              General Settings
            </button>
            <button 
              className={`settings-tab ${activeTab === 'shipping' ? 'active' : ''}`}
              onClick={() => setActiveTab('shipping')}
            >
              Shipping Methods
            </button>
            <button 
              className={`settings-tab ${activeTab === 'payment' ? 'active' : ''}`}
              onClick={() => setActiveTab('payment')}
            >
              Payment Gateways
            </button>
            <button 
              className={`settings-tab ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              User Roles
            </button>
          </div>

          <div className="settings-content">
            {activeTab === 'general' && (
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2 className="admin-card-title">General Settings</h2>
                </div>
                <div className="admin-card-body">
                  <div className="settings-form">
                    <div className="form-field">
                      <label className="form-label">Store Name</label>
                      <input type="text" className="form-input" defaultValue="Thought To Ink" />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Store Email</label>
                      <input type="email" className="form-input" defaultValue="admin@thoughttoink.com" />
                    </div>
                    <div className="form-field">
                      <label className="form-label">Currency</label>
                      <select className="form-input">
                        <option>INR - Indian Rupee (₹)</option>
                        <option>USD - US Dollar ($)</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label className="form-label">Time Zone</label>
                      <select className="form-input">
                        <option>Asia/Kolkata (IST)</option>
                        <option>America/New_York (EST)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2 className="admin-card-title">Shipping Methods</h2>
                </div>
                <div className="admin-card-body">
                  <div className="shipping-methods">
                    <div className="shipping-method">
                      <div className="method-info">
                        <h4>Standard Shipping</h4>
                        <p>5-7 business days</p>
                      </div>
                      <div className="method-price">₹50</div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="shipping-method">
                      <div className="method-info">
                        <h4>Express Shipping</h4>
                        <p>2-3 business days</p>
                      </div>
                      <div className="method-price">₹150</div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2 className="admin-card-title">Payment Gateways</h2>
                </div>
                <div className="admin-card-body">
                  <div className="payment-gateways">
                    <div className="payment-method">
                      <div className="method-info">
                        <h4>Cash on Delivery</h4>
                        <p>Pay when you receive</p>
                      </div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                    <div className="payment-method">
                      <div className="method-info">
                        <h4>Razorpay</h4>
                        <p>Credit/Debit Cards, UPI, Wallets</p>
                      </div>
                      <label className="toggle-switch">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="admin-card">
                <div className="admin-card-header">
                  <h2 className="admin-card-title">User Roles & Permissions</h2>
                </div>
                <div className="admin-card-body">
                  <div className="user-roles">
                    <div className="role-item">
                      <h4>Administrator</h4>
                      <p>Full access to all features</p>
                      <span className="role-count">2 users</span>
                    </div>
                    <div className="role-item">
                      <h4>Manager</h4>
                      <p>Can manage orders and products</p>
                      <span className="role-count">5 users</span>
                    </div>
                    <div className="role-item">
                      <h4>Support</h4>
                      <p>View-only access</p>
                      <span className="role-count">3 users</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminSettings;
