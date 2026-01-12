import React, { useState, useEffect, useContext } from 'react';
import * as ordersAPI from '../../api/orders.js';
import { ToastContext } from '../../context/ToastContext.jsx';

const AdminOrders = () => {
  const { addToast } = useContext(ToastContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await ordersAPI.getAll();
      setOrders(data);
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      addToast('Cập nhật trạng thái thành công!', 'success');
      loadOrders();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { text: '⏳ Chờ xác nhận', color: 'warning' },
      confirmed: { text: '✅ Đã xác nhận', color: 'info' },
      delivering: { text: '🚚 Đang giao', color: 'primary' },
      completed: { text: '✓ Hoàn thành', color: 'success' },
      canceled: { text: '❌ Đã hủy', color: 'danger' }
    };
    const s = statusMap[status] || { text: status, color: 'secondary' };
    return <span className={`badge badge-${s.color}`}>{s.text}</span>;
  };

  const filteredOrders = orders.filter(order => {
    const matchSearch = order.id.toString().includes(search) || 
                       order.tong_tien.toString().includes(search);
    const matchFilter = !filter || order.trang_thai === filter;
    return matchSearch && matchFilter;
  });

  if (loading && orders.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-orders">
      <div className="admin-header-section">
        <h2>📦 Quản Lý Đơn Hàng</h2>
        <span className="order-count">Tổng: {orders.length} đơn</span>
      </div>

      <div className="admin-filters">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm theo ID hoặc giá..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="filter-input"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">Tất cả trạng thái</option>
          <option value="pending">⏳ Chờ xác nhận</option>
          <option value="confirmed">✅ Đã xác nhận</option>
          <option value="delivering">🚚 Đang giao</option>
          <option value="completed">✓ Hoàn thành</option>
          <option value="canceled">❌ Đã hủy</option>
        </select>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Người Dùng</th>
            <th>Tổng Tiền</th>
            <th>Trạng Thái</th>
            <th>Ngày Tạo</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <React.Fragment key={order.id}>
              <tr>
                <td>#{order.id}</td>
                <td>{order.ho_ten || 'N/A'}</td>
                <td><strong>{order.tong_tien.toLocaleString('vi-VN')}đ</strong></td>
                <td>{getStatusBadge(order.trang_thai)}</td>
                <td>{new Date(order.tao_luc).toLocaleDateString('vi-VN')}</td>
                <td>
                  <button
                    className="btn btn-sm btn-info"
                    onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                  >
                    {expandedId === order.id ? '▼ Ẩn' : '▶ Chi tiết'}
                  </button>
                </td>
              </tr>

              {expandedId === order.id && (
                <tr className="admin-detail-row">
                  <td colSpan="6">
                    <div className="order-details">
                      <div className="detail-group">
                        <h4>Thông Tin Giao Hàng</h4>
                        <p><strong>Địa Chỉ:</strong> {order.dia_chi || 'N/A'}</p>
                        <p><strong>Số Điện Thoại:</strong> {order.so_dien_thoai || 'N/A'}</p>
                        <p><strong>Ghi Chú:</strong> {order.ghi_chu || 'Không có'}</p>
                      </div>

                      <div className="detail-group">
                        <h4>Cập Nhật Trạng Thái</h4>
                        <div className="status-buttons">
                          <button
                            className="btn btn-sm"
                            onClick={() => handleStatusChange(order.id, 'confirmed')}
                            disabled={order.trang_thai === 'completed' || order.trang_thai === 'canceled'}
                          >
                            ✅ Xác Nhận
                          </button>
                          <button
                            className="btn btn-sm"
                            onClick={() => handleStatusChange(order.id, 'delivering')}
                            disabled={order.trang_thai === 'completed' || order.trang_thai === 'canceled'}
                          >
                            🚚 Giao Hàng
                          </button>
                          <button
                            className="btn btn-sm"
                            onClick={() => handleStatusChange(order.id, 'completed')}
                            disabled={order.trang_thai === 'completed' || order.trang_thai === 'canceled'}
                          >
                            ✓ Hoàn Thành
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleStatusChange(order.id, 'canceled')}
                            disabled={order.trang_thai === 'completed' || order.trang_thai === 'canceled'}
                          >
                            ❌ Hủy
                          </button>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {filteredOrders.length === 0 && (
        <div className="admin-empty">Không tìm thấy đơn hàng nào</div>
      )}
    </div>
  );
};

export default AdminOrders;
