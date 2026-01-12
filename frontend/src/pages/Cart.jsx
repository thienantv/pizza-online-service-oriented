import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../styles/Cart.css';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useContext(CartContext);

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Giỏ hàng trống');
      return;
    }
    window.history.pushState(null, '', '/checkout');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const totalPrice = getTotalPrice();

  return (
    <div className="cart-page">
      <h1>Giỏ Hàng</h1>

      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Giỏ hàng trống</p>
          <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
            Tiếp Tục Mua Hàng
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Sản Phẩm</th>
                <th>Kích Cỡ</th>
                <th>Đơn Giá</th>
                <th>Số Lượng</th>
                <th>Thành Tiền</th>
                <th>Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.cartKey}>
                  <td>
                    <div className="item-name">
                      {item.hinh_anh && <img src={item.hinh_anh} alt={item.ten} />}
                      <span>{item.ten}</span>
                    </div>
                  </td>
                  <td>{item.size_name}</td>
                  <td>{item.don_gia.toLocaleString()}đ</td>
                  <td>
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.cartKey, item.so_luong - 1)}>-</button>
                      <input type="number" value={item.so_luong} readOnly />
                      <button onClick={() => updateQuantity(item.cartKey, item.so_luong + 1)}>+</button>
                    </div>
                  </td>
                  <td>{(item.don_gia * item.so_luong).toLocaleString()}đ</td>
                  <td>
                    <button
                      className="btn btn-danger btn-small"
                      onClick={() => removeFromCart(item.cartKey)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Tổng cộng:</span>
              <span className="total">{totalPrice.toLocaleString()}đ</span>
            </div>
            <div className="cart-actions">
              <button className="btn btn-secondary" onClick={() => window.location.href = '/'}>
                Tiếp Tục Mua
              </button>
              <button className="btn btn-primary" onClick={handleCheckout}>
                Thanh Toán
              </button>
              <button className="btn btn-danger" onClick={clearCart}>
                Xóa Tất Cả
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
