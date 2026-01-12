import React, { useContext, useState } from 'react';
import { FiX } from 'react-icons/fi';
import { AuthModalContext } from '../context/AuthModalContext';
import { ToastContext } from '../context/ToastContext';
import * as authAPI from '../api/auth';
import '../styles/AuthModal.css';

const AuthModal = () => {
  const { modalMode, setModalMode } = useContext(AuthModalContext);
  const { addToast } = useContext(ToastContext);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    mat_khau: '',
    ten: '',
    confirm_password: ''
  });

  const handleClose = () => setModalMode(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.mat_khau || !formData.ten) {
      addToast('Vui lòng điền tất cả trường', 'error');
      return;
    }
    if (formData.mat_khau !== formData.confirm_password) {
      addToast('Mật khẩu không khớp', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const response = await authAPI.register(formData.email, formData.mat_khau, formData.ten);
      localStorage.setItem('authToken', response.token);
      window.location.href = '/';
      addToast('Đăng ký thành công!', 'success');
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.mat_khau) {
      addToast('Vui lòng điền email và mật khẩu', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const response = await authAPI.login(formData.email, formData.mat_khau);
      localStorage.setItem('authToken', response.token);
      window.location.href = '/';
      addToast('Đăng nhập thành công!', 'success');
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (!modalMode) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose}>
          <FiX size={24} />
        </button>

        {modalMode === 'login' ? (
          <form onSubmit={handleLogin}>
            <h2>Đăng Nhập</h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="mat_khau"
              placeholder="Mật khẩu"
              value={formData.mat_khau}
              onChange={handleChange}
              required
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Đang xử lý...' : 'Đăng Nhập'}
            </button>
            <p className="toggle-mode">
              Chưa có tài khoản?{' '}
              <button
                type="button"
                onClick={() => {
                  setFormData({ email: '', mat_khau: '', ten: '', confirm_password: '' });
                  setModalMode('register');
                }}
              >
                Đăng ký
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <h2>Đăng Ký</h2>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="ten"
              placeholder="Họ và tên"
              value={formData.ten}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="mat_khau"
              placeholder="Mật khẩu"
              value={formData.mat_khau}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirm_password"
              placeholder="Xác nhận mật khẩu"
              value={formData.confirm_password}
              onChange={handleChange}
              required
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Đang xử lý...' : 'Đăng Ký'}
            </button>
            <p className="toggle-mode">
              Đã có tài khoản?{' '}
              <button
                type="button"
                onClick={() => {
                  setFormData({ email: '', mat_khau: '', ten: '', confirm_password: '' });
                  setModalMode('login');
                }}
              >
                Đăng nhập
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
