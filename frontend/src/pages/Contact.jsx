import React, { useState, useContext } from 'react';
import { ToastContext } from '../context/ToastContext';
import * as contactsAPI from '../api/contacts';
import '../styles/Contact.css';

const Contact = () => {
  const { addToast } = useContext(ToastContext);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    ten: '',
    email: '',
    noi_dung: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.ten || !formData.email || !formData.noi_dung) {
      addToast('Vui lòng điền tất cả trường', 'error');
      return;
    }

    setIsLoading(true);
    try {
      await contactsAPI.create(formData);
      addToast('Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm.', 'success');
      setFormData({ ten: '', email: '', noi_dung: '' });
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <h1>Liên Hệ Với Chúng Tôi</h1>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Thông Tin Liên Hệ</h2>
          <div className="info-item">
            <h3>Email</h3>
            <p>info@pizzaonline.com</p>
          </div>
          <div className="info-item">
            <h3>Điện Thoại</h3>
            <p>1900-XXXX</p>
          </div>
          <div className="info-item">
            <h3>Địa Chỉ</h3>
            <p>123 Phố Pizza, Hà Nội, Việt Nam</p>
          </div>
          <div className="info-item">
            <h3>Giờ Làm Việc</h3>
            <p>Thứ 2 - Chủ nhật: 10:00 - 22:00</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Gửi Tin Nhắn</h2>
          
          <div className="form-group">
            <label htmlFor="ten">Họ Tên *</label>
            <input
              type="text"
              id="ten"
              name="ten"
              value={formData.ten}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="noi_dung">Nội Dung *</label>
            <textarea
              id="noi_dung"
              name="noi_dung"
              value={formData.noi_dung}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? 'Đang gửi...' : 'Gửi Tin Nhắn'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
