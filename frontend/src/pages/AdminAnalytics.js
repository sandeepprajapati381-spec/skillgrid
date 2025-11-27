import React from 'react';
import { TrendingUp, Users, Package, ShoppingCart } from 'lucide-react';
import AdminSidebar from '../components/AdminSidebar';
import { productStats } from '../mock-admin';

const AdminAnalytics = () => {
  const categoryData = [
    { name: 'English', value: 35, color: '#5b7a9a' },
    { name: 'Mathematics', value: 28, color: '#7c8fa8' },
    { name: 'Science', value: 20, color: '#9fa8c9' },
    { name: 'Others', value: 17, color: '#b8c1d8' }
  ];

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Analytics & Insights</h1>
            <p className="admin-page-subtitle">Deep dive into your business metrics</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Conversion Rate</span>
              <TrendingUp size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">3.2%</div>
            <div className="stat-card-change positive">+0.5% from last month</div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Avg Order Value</span>
              <ShoppingCart size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">₹625</div>
            <div className="stat-card-change positive">+₹45 from last month</div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Customer Lifetime Value</span>
              <Users size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">₹4,250</div>
            <div className="stat-card-change neutral">Industry average</div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-card-header">
              <span className="stat-card-label">Products Sold</span>
              <Package size={20} className="stat-card-icon" />
            </div>
            <div className="stat-card-value">1,247</div>
            <div className="stat-card-change positive">+15% this month</div>
          </div>
        </div>

        <div className="analytics-grid">
          {/* Sales by Category - Pie Chart */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h2 className="admin-card-title">Sales by Category</h2>
            </div>
            <div className="admin-card-body">
              <div className="pie-chart-container">
                <svg viewBox="0 0 200 200" className="pie-chart">
                  <circle cx="100" cy="100" r="80" fill="#5b7a9a" />
                  <circle cx="100" cy="100" r="80" fill="#7c8fa8" 
                    strokeDasharray="175 502" strokeDashoffset="-60" 
                    stroke="#7c8fa8" strokeWidth="160" fill="none" />
                  <circle cx="100" cy="100" r="80" fill="#9fa8c9" 
                    strokeDasharray="125 502" strokeDashoffset="-235" 
                    stroke="#9fa8c9" strokeWidth="160" fill="none" />
                  <circle cx="100" cy="100" r="80" fill="#b8c1d8" 
                    strokeDasharray="107 502" strokeDashoffset="-360" 
                    stroke="#b8c1d8" strokeWidth="160" fill="none" />
                </svg>
                <div className="pie-chart-legend">
                  {categoryData.map((cat, i) => (
                    <div key={i} className="legend-item">
                      <span className="legend-color" style={{ background: cat.color }}></span>
                      <span className="legend-label">{cat.name}</span>
                      <span className="legend-value">{cat.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Top Products */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h2 className="admin-card-title">Top Selling Products</h2>
            </div>
            <div className="admin-card-body">
              <div className="top-products-list">
                {productStats.map((product, index) => (
                  <div key={index} className="top-product-item">
                    <div className="product-rank">#{index + 1}</div>
                    <div className="product-details">
                      <div className="product-name">{product.name}</div>
                      <div className="product-sales">{product.sales} units sold</div>
                    </div>
                    <div className="product-revenue">₹{product.revenue.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminAnalytics;
