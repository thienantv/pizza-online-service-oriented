import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import { apiFetch } from '../services/apiClient';
import '../styles/Wishlists.css';

function decodeJwt(token) {
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(payload).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export default function Wishlists() {
  const { token, user } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);

  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user || !user.id) return;
    
    const loadWishlists = async () => {
      try {
        setError('');
        const data = await apiFetch(`/users/${user.id}/wishlists`);
        const items = Array.isArray(data) ? data : (data && data.data ? data.data : []);
        setWishlistItems(items);
      } catch (err) {
        setError('Lỗi tải danh sách yêu thích');
        addToast('Lỗi tải danh sách yêu thích', 'error');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadWishlists();
  }, [user, addToast]);

  const handleRemove = async (pizzaId) => {
    try {
      await apiFetch(`/users/${user.id}/wishlists/${pizzaId}`, {
        method: 'DELETE'
      });
      setWishlistItems(prev => prev.filter(item => item.id !== pizzaId));
      addToast('Đã xóa khỏi danh sách yêu thích', 'success');
    } catch (err) {
      setError('Lỗi xóa sản phẩm khỏi yêu thích');
      addToast('Lỗi xóa sản phẩm khỏi yêu thích', 'error');
      console.error(err);
    }
  };

  const handleAddToCart = (pizza) => {
    // Redirect to product detail page
    window.location.href = `/product/${pizza.id}`;
  };

  if (!token) {
    return (
      <section className="wishlists-page">
        <div className="wishlists-container">
          <div className="wishlists-empty">
            <h2>Danh sách yêu thích</h2>
            <p>Bạn chưa đăng nhập. Vui lòng <a href="/">quay lại trang chủ</a> để đăng nhập.</p>
          </div>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="wishlists-page">
        <div className="wishlists-container">Đang tải...</div>
      </section>
    );
  }

  return (
    <section className="wishlists-page">
      <div className="wishlists-container">
        <h1>Danh sách yêu thích</h1>

        {error && <div className="alert alert-error">{error}</div>}

        {wishlistItems.length === 0 ? (
          <div className="wishlists-empty">
            <p>Danh sách yêu thích của bạn trống</p>
            <a href="/" className="btn-continue">Tiếp tục mua sắm</a>
          </div>
        ) : (
          <div className="wishlists-grid">
            {wishlistItems.map(pizza => (
              <div key={pizza.id} className="wishlist-item">
                <div className="item-image">
                  {pizza.hinhanh && <img src={pizza.hinhanh} alt={pizza.ten} />}
                </div>
                
                <div className="item-content">
                  <h3>{pizza.ten}</h3>
                  <p className="item-description">{pizza.mo_ta}</p>
                  <p className="item-price">{pizza.gia_co_ban?.toLocaleString()}₫</p>
                  
                  <div className="item-actions">
                    <button 
                      className="btn-cart" 
                      onClick={() => handleAddToCart(pizza)}
                    >
                      Thêm vào giỏ
                    </button>
                    <button 
                      className="btn-remove" 
                      onClick={() => handleRemove(pizza.id)}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
