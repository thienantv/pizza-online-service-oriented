import React, { useState, useEffect } from 'react';
import * as ordersAPI from '../../api/orders.js';
import * as pizzasAPI from '../../api/pizzas.js';
import * as usersAPI from '../../api/users.js';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    ordersToday: 0,
    revenueToday: 0,
    totalUsers: 0,
    totalPizzas: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      
      // Load orders
      const orders = await ordersAPI.getAll();
      const today = new Date().toISOString().split('T')[0];
      const ordersToday = orders.filter(o => 
        o.tao_luc.split('T')[0] === today
      ).length;
      const revenueToday = orders
        .filter(o => o.tao_luc.split('T')[0] === today)
        .reduce((sum, o) => sum + parseFloat(o.tong_tien), 0);

      // Load users
      const users = await usersAPI.getAll();
      
      // Load pizzas
      const pizzas = await pizzasAPI.getAll();

      setStats({
        ordersToday,
        revenueToday,
        totalUsers: users.length,
        totalPizzas: pizzas.length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-dashboard">
      <h2>📊 Bảng Điều Khiển</h2>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Đơn Hàng Hôm Nay</h3>
            <p className="stat-number">{stats.ordersToday}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Doanh Thu Hôm Nay</h3>
            <p className="stat-number">{stats.revenueToday.toLocaleString('vi-VN')}đ</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Tổng Người Dùng</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🍕</div>
          <div className="stat-info">
            <h3>Tổng Pizza</h3>
            <p className="stat-number">{stats.totalPizzas}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-welcome">
        <h3>Chào mừng đến với hệ thống quản lý!</h3>
        <p>Sử dụng menu bên trái để quản lý các tài nguyên của hệ thống.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
