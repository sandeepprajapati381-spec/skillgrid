import React, { useState } from 'react';
import { Search, Filter, Download, Eye, MoreVertical } from 'lucide-react';
import { recentOrders } from '../mock-admin';
import AdminSidebar from '../components/AdminSidebar';

const AdminOrders = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCustomizedOnly, setShowCustomizedOnly] = useState(false);

  const filteredOrders = recentOrders.filter(order => {
    const statusMatch = filterStatus === 'all' || order.status === filterStatus;
    const customizedMatch = !showCustomizedOnly || order.customized;
    return statusMatch && customizedMatch;
  });

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Orders Management</h1>
            <p className="admin-page-subtitle">View and manage all customer orders</p>
          </div>
          <div className="admin-header-actions">
            <button className="admin-btn-secondary">
              <Download size={16} />
              Export Orders
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="admin-card">
          <div className="admin-filters-bar">
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search orders by ID or customer..."
                className="search-input"
              />
            </div>

            <div className="filter-controls">
              <div className="filter-group">
                <Filter size={16} />
                <select 
                  className="filter-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>

              <label className="checkbox-filter">
                <input
                  type="checkbox"
                  checked={showCustomizedOnly}
                  onChange={(e) => setShowCustomizedOnly(e.target.checked)}
                />
                <span>Customized Orders Only</span>
              </label>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">All Orders ({filteredOrders.length})</h2>
          </div>
          <div className="admin-card-body">
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td>
                        <span className="order-id">{order.id}</span>
                      </td>
                      <td>
                        <span className="customer-name">{order.customer}</span>
                      </td>
                      <td>
                        <span className="order-items">
                          {order.items}
                          {order.customized && <span className="customized-badge">Customized</span>}
                        </span>
                      </td>
                      <td>
                        <span className="order-total">₹{order.total}</span>
                      </td>
                      <td>
                        <span className={`status-badge status-${order.status}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <span className="order-date">{order.date}</span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="action-btn" title="View Details">
                            <Eye size={16} />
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

export default AdminOrders;
