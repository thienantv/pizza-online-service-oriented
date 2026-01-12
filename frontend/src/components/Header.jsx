import React, { useContext } from 'react';
import { FiMenu, FiShoppingCart, FiUser, FiLogOut, FiSearch } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { AuthModalContext } from '../context/AuthModalContext';
import { SearchContext } from '../context/SearchContext';
import '../styles/Header.css';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { items } = useContext(CartContext);
  const { setModalMode } = useContext(AuthModalContext);
  const { searchQuery, setSearchQuery } = useContext(SearchContext);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const goToCart = () => {
    window.history.pushState(null, '', '/cart');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const goToProfile = () => {
    window.history.pushState(null, '', '/profile');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const goHome = () => {
    window.history.pushState(null, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="container header-container">
          <div className="logo" onClick={goHome} style={{ cursor: 'pointer' }}>
            🍕 Pizza Online
          </div>

          <div className="search-bar">
            <FiSearch />
            <input
              type="text"
              placeholder="Tìm pizza..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>

          <div className="header-actions">
            <button className="cart-btn" onClick={goToCart}>
              <FiShoppingCart size={24} />
              {items.length > 0 && <span className="cart-badge">{items.length}</span>}
            </button>

            {user ? (
              <>
                <button className="profile-btn" onClick={goToProfile}>
                  <FiUser size={24} />
                </button>
                <button className="logout-btn" onClick={logout}>
                  <FiLogOut size={24} />
                </button>
                <span className="user-name">{user.email}</span>
              </>
            ) : (
              <>
                <button
                  className="login-btn"
                  onClick={() => setModalMode('login')}
                >
                  Đăng Nhập
                </button>
                <button
                  className="register-btn"
                  onClick={() => setModalMode('register')}
                >
                  Đăng Ký
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container nav-links">
          <a href="/" onClick={(e) => { e.preventDefault(); goHome(); }}>Trang Chủ</a>
          <a href="/about">Về Chúng Tôi</a>
          <a href="/contact">Liên Hệ</a>
          {user && (
            <>
              <a href="/reviews">Đánh Giá</a>
              <a href="/wishlists">Yêu Thích</a>
            </>
          )}
          {user?.vai_tro === 'admin' && (
            <a href="/admin" className="admin-link">Quản Lý</a>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
