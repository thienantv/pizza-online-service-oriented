import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import * as ordersAPI from '../api/orders';
import '../styles/Checkout.css';

const Checkout = () => {
  const { items, clearCart, getTotalPrice } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    dia_chi_giao: '',
    phuong_thuc_thanh_toan: 'cash',
    ghi_chu: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.dia_chi_giao) {
      addToast('Vui lòng nhập địa chỉ giao hàng', 'error');
      return;
    }

    if (items.length === 0) {
      addToast('Giỏ hàng trống', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const orderData = {
        dia_chi_giao: formData.dia_chi_giao,
        phuong_thuc_thanh_toan: formData.phuong_thuc_thanh_toan,
        items: items.map(item => ({
          pizza_id: item.pizza_id,
          size_id: item.size_id,
          so_luong: item.so_luong
        }))
      };

      const response = await ordersAPI.create(orderData);
      clearCart();
      window.history.pushState(null, '', `/order-success/${response.order.id}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      addToast('Đặt hàng thành công!', 'success');
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <p>Giỏ hàng trống. Vui lòng thêm sản phẩm trước khi thanh toán.</p>
          <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
            Tiếp Tục Mua Hàng
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Thanh Toán</h1>
      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h2>Thông Tin Giao Hàng</h2>
            
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={user?.email} disabled />
            </div>

            <div className="form-group">
              <label>Địa Chỉ Giao Hàng *</label>
              <textarea
                name="dia_chi_giao"
                value={formData.dia_chi_giao}
                onChange={handleChange}
                required
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Phương Thức Thanh Toán</label>
              <select
                name="phuong_thuc_thanh_toan"
                value={formData.phuong_thuc_thanh_toan}
                onChange={handleChange}
              >
                <option value="cash">Thanh toán khi nhận hàng</option>
                <option value="bank">Chuyển khoản</option>
                <option value="card">Thẻ tín dụng</option>
              </select>
            </div>

            <div className="form-group">
              <label>Ghi Chú Đơn Hàng</label>
              <textarea
                name="ghi_chu"
                value={formData.ghi_chu}
                onChange={handleChange}
                rows="2"
              />
            </div>
          </div>

          <div className="order-summary">
            <h2>Tóm Tắt Đơn Hàng</h2>
            <div className="summary-items">
              {items.map(item => (
                <div key={item.cartKey} className="summary-item">
                  <span>{item.ten} ({item.size_name}) x{item.so_luong}</span>
                  <span>{(item.don_gia * item.so_luong).toLocaleString()}đ</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Tổng cộng:</span>
              <span>{totalPrice.toLocaleString()}đ</span>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading}>
              {isLoading ? 'Đang xử lý...' : 'Đặt Hàng'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
