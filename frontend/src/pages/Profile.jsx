import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import * as ordersAPI from '../api/orders';
import '../styles/Profile.css';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      window.location.href = '/';
      return;
    }

    const loadOrders = async () => {
      try {
        const ordersData = await ordersAPI.getAll();
        setOrders(ordersData || []);
      } catch (error) {
        console.error('Failed to load orders:', error);
        addToast('Lỗi tải đơn hàng', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    loadOrders();
  }, [user, addToast]);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <h1>Hồ Sơ Cá Nhân</h1>

      <div className="profile-container">
        <div className="profile-info">
          <div className="info-card">
            <h2>Thông Tin Tài Khoản</h2>
            <div className="info-row">
              <span className="label">Email:</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="info-row">
              <span className="label">Vai Trò:</span>
              <span className="value">
                {user.vai_tro === 'admin' ? 'Quản Trị Viên' : 
                 user.vai_tro === 'staff' ? 'Nhân Viên' : 'Khách Hàng'}
              </span>
            </div>
            <button className="btn btn-danger" onClick={handleLogout}>
              Đăng Xuất
            </button>
          </div>
        </div>

        <div className="orders-section">
          <h2>Lịch Sử Đơn Hàng</h2>
          {isLoading ? (
            <p>Đang tải...</p>
          ) : orders.length === 0 ? (
            <p className="no-orders">Chưa có đơn hàng nào</p>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Mã Đơn</th>
                  <th>Tổng Tiền</th>
                  <th>Trạng Thái</th>
                  <th>Ngày Đặt</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.tong_tien.toLocaleString()}đ</td>
                    <td className={`status status-${order.trang_thai}`}>
                      {order.trang_thai === 'pending' && 'Đang xử lý'}
                      {order.trang_thai === 'confirmed' && 'Đã xác nhận'}
                      {order.trang_thai === 'delivering' && 'Đang giao'}
                      {order.trang_thai === 'completed' && 'Hoàn thành'}
                      {order.trang_thai === 'canceled' && 'Đã hủy'}
                    </td>
                    <td>{new Date(order.tao_luc).toLocaleDateString('vi-VN')}</td>
                    <td>
                      <button
                        className="btn btn-secondary btn-small"
                        onClick={() => window.location.href = `/order-detail/${order.id}`}
                      >
                        Chi Tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
