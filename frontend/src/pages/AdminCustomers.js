import React from 'react';
import { Search, Download, Mail, MoreVertical } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';

const mockCustomers = [
  { id: 1, name: 'Priya Sharma', email: 'priya.sharma@email.com', orders: 12, joined: '2024-03-15', status: 'active' },
  { id: 2, name: 'Rajesh Kumar', email: 'rajesh.k@email.com', orders: 8, joined: '2024-05-20', status: 'active' },
  { id: 3, name: 'Anita Desai', email: 'anita.desai@email.com', orders: 15, joined: '2024-01-10', status: 'active' },
  { id: 4, name: 'Vikram Singh', email: 'vikram.singh@email.com', orders: 5, joined: '2024-07-08', status: 'active' },
  { id: 5, name: 'Meera Patel', email: 'meera.patel@email.com', orders: 20, joined: '2023-11-25', status: 'active' },
  { id: 6, name: 'Arjun Reddy', email: 'arjun.reddy@email.com', orders: 3, joined: '2025-08-01', status: 'new' }
];

const AdminCustomers = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Customers</h1>
            <p className="admin-page-subtitle">Manage customer relationships</p>
          </div>
          <div className="admin-header-actions">
            <button className="admin-btn-secondary">
              <Download size={16} />
              Export List
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="admin-card">
          <div className="admin-filters-bar">
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search customers by name or email..."
                className="search-input"
              />
            </div>
          </div>
        </div>

        {/* Customers Table */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">All Customers ({mockCustomers.length})</h2>
          </div>
          <div className="admin-card-body">
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Email Address</th>
                    <th>Total Orders</th>
                    <th>Date Joined</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockCustomers.map(customer => (
                    <tr key={customer.id}>
                      <td>
                        <div className="customer-info">
                          <div className="customer-avatar">
                            {customer.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="customer-name">{customer.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="customer-email">{customer.email}</span>
                      </td>
                      <td>
                        <span className="customer-orders">{customer.orders} orders</span>
                      </td>
                      <td>
                        <span className="order-date">{customer.joined}</span>
                      </td>
                      <td>
                        <span className={`status-badge status-${customer.status}`}>
                          {customer.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="action-btn" title="Send Email">
                            <Mail size={16} />
                          </button>
                          <button className="action-btn" title="More Options">
                            <MoreVertical size={16} />
                          </button>
                        </div>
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

export default AdminCustomers;
