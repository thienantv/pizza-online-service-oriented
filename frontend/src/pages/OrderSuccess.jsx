import React, { useEffect, useState } from 'react';
import * as ordersAPI from '../api/orders';
import '../styles/OrderSuccess.css';

const OrderSuccess = ({ orderId }) => {
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const orderData = await ordersAPI.getById(orderId);
        setOrder(orderData);
      } catch (error) {
        console.error('Failed to load order:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadOrder();
  }, [orderId]);

  if (isLoading) return <div className="loading">Đang tải...</div>;

  return (
    <div className="order-success">
      <div className="success-container">
        <div className="success-icon">✓</div>
        <h1>Đặt Hàng Thành Công!</h1>
        
        {order && (
          <div className="order-details">
            <div className="detail-row">
              <span className="label">Mã Đơn Hàng:</span>
              <span className="value">#{order.id}</span>
            </div>
            <div className="detail-row">
              <span className="label">Tổng Tiền:</span>
              <span className="value">{order.tong_tien.toLocaleString()}đ</span>
            </div>
            <div className="detail-row">
              <span className="label">Trạng Thái:</span>
              <span className={`status status-${order.trang_thai}`}>
                {order.trang_thai === 'pending' && 'Đang xử lý'}
                {order.trang_thai === 'confirmed' && 'Đã xác nhận'}
                {order.trang_thai === 'delivering' && 'Đang giao'}
                {order.trang_thai === 'completed' && 'Hoàn thành'}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Địa Chỉ Giao:</span>
              <span className="value">{order.dia_chi_giao}</span>
            </div>
          </div>
        )}

        <p className="message">
          Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn sớm.
        </p>

        <div className="action-buttons">
          <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
            Tiếp Tục Mua Hàng
          </button>
          <button className="btn btn-secondary" onClick={() => window.location.href = '/profile'}>
            Xem Đơn Hàng
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
