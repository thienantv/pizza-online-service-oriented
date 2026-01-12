import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-column">
          <h3>Về Pizza Online</h3>
          <p>Đặt pizza ngon, nhanh chóng, giao tận nơi.</p>
        </div>
        <div className="footer-column">
          <h3>Liên Kết</h3>
          <ul>
            <li><a href="/">Trang Chủ</a></li>
            <li><a href="/about">Về Chúng Tôi</a></li>
            <li><a href="/contact">Liên Hệ</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Thông Tin Liên Hệ</h3>
          <p>Email: info@pizzaonline.com</p>
          <p>Phone: 1900-xxxx</p>
          <p>Địa chỉ: 123 Phố Pizza, Hà Nội</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Pizza Online. Tất cả quyền lợi được bảo vệ.</p>
      </div>
    </footer>
  );
};

export default Footer;
