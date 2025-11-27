import React from 'react';
import { TrendingUp, ShoppingCart, Package, Users } from 'lucide-react';
import { salesData, dashboardStats, recentOrders } from '../mock-admin';
import AdminSidebar from '../components/AdminSidebar';

const AdminDashboard = () => {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Dashboard Overview</h1>
            <p className="admin-page-subtitle">Welcome back, here's what's happening today</p>
          </div>
          <div className="admin-header-actions">
            <button className="admin-btn-secondary">Export Report</button>
            <button className="admin-btn-primary">New Order</button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Today's Revenue</span>
              <TrendingUp size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">₹{dashboardStats.todayRevenue.toLocaleString()}</div>
            <div className="stat-card-change positive">+12.5% from yesterday</div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Pending Orders</span>
              <ShoppingCart size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">{dashboardStats.pendingOrders}</div>
            <div className="stat-card-change neutral">{dashboardStats.totalOrders} total this month</div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Total Products</span>
              <Package size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">{dashboardStats.totalProducts}</div>
            <div className="stat-card-change neutral">Across all categories</div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Total Customers</span>
              <Users size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">{dashboardStats.totalCustomers.toLocaleString()}</div>
            <div className="stat-card-change positive">+8.2% growth</div>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Revenue Overview</h2>
            <div className="admin-card-actions">
              <button className="chart-filter active">Month</button>
              <button className="chart-filter">Quarter</button>
              <button className="chart-filter">Year</button>
            </div>
          </div>
          <div className="admin-card-body">
            <div className="sales-chart">
              <div className="chart-y-axis">
                <span>₹80K</span>
                <span>₹60K</span>
                <span>₹40K</span>
                <span>₹20K</span>
                <span>₹0</span>
              </div>
              <div className="chart-bars">
                {salesData.map((data, index) => {
                  const maxRevenue = Math.max(...salesData.map(d => d.revenue));
                  const height = (data.revenue / maxRevenue) * 100;
                  return (
                    <div key={index} className="chart-bar-wrapper">
                      <div 
                        className="chart-bar" 
                        style={{ height: `${height}%` }}
                        title={`₹${data.revenue.toLocaleString()}`}
                      >
                        <span className="bar-value">₹{(data.revenue / 1000).toFixed(0)}K</span>
                      </div>
                      <span className="chart-label">{data.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h2 className="admin-card-title">Recent Orders</h2>
            <button className="admin-link-button">View All</button>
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
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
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

export default AdminDashboard;
