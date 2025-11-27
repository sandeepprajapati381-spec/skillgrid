import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, Package } from 'lucide-react';
import { products } from '../mock';
import AdminSidebar from '../components/AdminSidebar';

const AdminProducts = () => {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-page-title">Products Inventory</h1>
            <p className="admin-page-subtitle">Manage your product catalog</p>
          </div>
          <div className="admin-header-actions">
            <button className="admin-btn-primary">
              <Plus size={16} />
              Add New Product
            </button>
          </div>
        </div>

        {/* Search and View Toggle */}
        <div className="admin-card">
          <div className="admin-filters-bar">
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
              />
            </div>

            <div className="view-toggle">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                Grid
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid-admin">
          {products.map(product => (
            <div key={product.id} className="admin-product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image-admin" />
                {product.inStock ? (
                  <span className="stock-badge in-stock">In Stock</span>
                ) : (
                  <span className="stock-badge out-stock">Low Stock</span>
                )}
              </div>
              
              <div className="product-info-admin">
                <h3 className="product-title-admin">{product.title}</h3>
                <div className="product-meta-admin">
                  <span className="product-grade">{product.grade}</span>
                  <span className="product-subject">{product.subject}</span>
                </div>
                <div className="product-price-admin">
                  <span className="price-value">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="price-original">₹{product.originalPrice}</span>
                  )}
                </div>
                <div className="product-stats">
                  <span><Package size={14} /> Stock: 45</span>
                </div>
              </div>

              <div className="product-actions-admin">
                <button className="action-btn-admin edit">
                  <Edit size={16} />
                  Edit
                </button>
                <button className="action-btn-admin delete">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminProducts;
