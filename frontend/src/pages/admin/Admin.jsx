import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx';
import AdminDashboard from '../../components/admin/AdminDashboard.jsx';
import AdminPizzas from '../../components/admin/AdminPizzas.jsx';
import AdminCategories from '../../components/admin/AdminCategories.jsx';
import AdminOrders from '../../components/admin/AdminOrders.jsx';
import AdminUsers from '../../components/admin/AdminUsers.jsx';
import AdminBanners from '../../components/admin/AdminBanners.jsx';
import AdminContacts from '../../components/admin/AdminContacts.jsx';
import AdminSizes from '../../components/admin/AdminSizes.jsx';
import '../../styles/Admin.css';

const Admin = () => {
  const { user, logout } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    if (!user || user.vai_tro !== 'admin') {
      window.location.href = '/';
      return;
    }
  }, [user]);

  if (!user || user.vai_tro !== 'admin') return null;

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'orders':
        return <AdminOrders />;
      case 'pizzas':
        return <AdminPizzas />;
      case 'categories':
        return <AdminCategories />;
      case 'sizes':
        return <AdminSizes />;
      case 'users':
        return <AdminUsers />;
      case 'banners':
        return <AdminBanners />;
      case 'contacts':
        return <AdminContacts />;
      default:
        return <AdminDashboard />;
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>🍕 Quản Lý Hệ Thống Pizza</h1>
        <div className="admin-user-info">
          <span>👤 {user.ten}</span>
          <button onClick={handleLogout} className="btn-logout">Đăng Xuất</button>
        </div>
      </header>

      <div className="admin-container">
        <aside className="admin-sidebar">
          <nav className="admin-menu">
            <button
              className={`menu-item ${currentPage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentPage('dashboard')}
            >
              📊 Tổng Quan
            </button>
            <button
              className={`menu-item ${currentPage === 'orders' ? 'active' : ''}`}
              onClick={() => setCurrentPage('orders')}
            >
              📦 Đơn Hàng
            </button>
            <button
              className={`menu-item ${currentPage === 'pizzas' ? 'active' : ''}`}
              onClick={() => setCurrentPage('pizzas')}
            >
              🍕 Pizza
            </button>
            <button
              className={`menu-item ${currentPage === 'categories' ? 'active' : ''}`}
              onClick={() => setCurrentPage('categories')}
            >
              📂 Danh Mục
            </button>
            <button
              className={`menu-item ${currentPage === 'sizes' ? 'active' : ''}`}
              onClick={() => setCurrentPage('sizes')}
            >
              📏 Size
            </button>
            <button
              className={`menu-item ${currentPage === 'users' ? 'active' : ''}`}
              onClick={() => setCurrentPage('users')}
            >
              👥 Người Dùng
            </button>
            <button
              className={`menu-item ${currentPage === 'banners' ? 'active' : ''}`}
              onClick={() => setCurrentPage('banners')}
            >
              🎨 Banner
            </button>
            <button
              className={`menu-item ${currentPage === 'contacts' ? 'active' : ''}`}
              onClick={() => setCurrentPage('contacts')}
            >
              💬 Liên Hệ
            </button>
          </nav>
        </aside>

        <main className="admin-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Admin;
