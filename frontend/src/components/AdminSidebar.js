import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Users, Settings } from 'lucide-react';

const AdminSidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/admin/products', icon: Package, label: 'Products' },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/admin/customers', icon: Users, label: 'Customers' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <aside className="admin-sidebar">
      <div className="admin-logo">
        <span className="admin-logo-think">Thought</span>
        <span className="admin-logo-to">To</span>
        <span className="admin-logo-ink">Ink</span>
      </div>
      <div className="admin-logo-subtitle">Admin Panel</div>

      <nav className="admin-nav">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`admin-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="admin-sidebar-footer">
        <div className="admin-user-info">
          <div className="admin-user-avatar">MP</div>
          <div className="admin-user-details">
            <div className="admin-user-name">Meera Patel</div>
            <div className="admin-user-role">Administrator</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
