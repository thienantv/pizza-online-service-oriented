import React, { useState, useEffect, useContext } from 'react';
import * as bannersAPI from '../../api/banners.js';
import { ToastContext } from '../../context/ToastContext.jsx';

const AdminBanners = () => {
  const { addToast } = useContext(ToastContext);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    tieu_de: '',
    mo_ta: '',
    anh_url: '',
    duong_dan: '#',
    trang_thai: 1
  });

  useEffect(() => {
    loadBanners();
  }, []);

  const loadBanners = async () => {
    try {
      setLoading(true);
      const data = await bannersAPI.getAll();
      setBanners(data);
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await bannersAPI.update(editingId, formData);
        addToast('Cập nhật banner thành công!', 'success');
      } else {
        await bannersAPI.create(formData);
        addToast('Tạo banner thành công!', 'success');
      }
      resetForm();
      loadBanners();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleEdit = (banner) => {
    setEditingId(banner.id);
    setFormData({
      tieu_de: banner.tieu_de,
      mo_ta: banner.mo_ta || '',
      anh_url: banner.anh_url || '',
      duong_dan: banner.duong_dan || '#',
      trang_thai: banner.trang_thai
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa banner này?')) {
      try {
        await bannersAPI.delete(id);
        addToast('Xóa banner thành công!', 'success');
        loadBanners();
      } catch (error) {
        addToast(error.message, 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      tieu_de: '',
      mo_ta: '',
      anh_url: '',
      duong_dan: '#',
      trang_thai: 1
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading && banners.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-banners">
      <div className="admin-header-section">
        <h2>🎨 Quản Lý Banner</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Hủy' : '➕ Thêm Banner'}
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tiêu Đề:</label>
            <input
              type="text"
              name="tieu_de"
              value={formData.tieu_de}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mô Tả:</label>
            <textarea
              name="mo_ta"
              value={formData.mo_ta}
              onChange={handleInputChange}
              rows="3"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>URL Ảnh:</label>
              <input
                type="url"
                name="anh_url"
                value={formData.anh_url}
                onChange={handleInputChange}
                placeholder="https://..."
              />
            </div>

            <div className="form-group">
              <label>Đường Dẫn:</label>
              <input
                type="text"
                name="duong_dan"
                value={formData.duong_dan}
                onChange={handleInputChange}
                placeholder="/, /product/1, ..."
              />
            </div>
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="trang_thai"
                checked={formData.trang_thai === 1}
                onChange={handleInputChange}
              />
              {' '}Kích Hoạt
            </label>
          </div>

          <button type="submit" className="btn btn-success">
            {editingId ? 'Cập Nhật' : 'Tạo Mới'}
          </button>
        </form>
      )}

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tiêu Đề</th>
            <th>Mô Tả</th>
            <th>Ảnh</th>
            <th>Trạng Thái</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {banners.map(banner => (
            <tr key={banner.id}>
              <td>#{banner.id}</td>
              <td>{banner.tieu_de}</td>
              <td>{banner.mo_ta || 'N/A'}</td>
              <td>
                {banner.anh_url && (
                  <img src={banner.anh_url} alt={banner.tieu_de} style={{ maxWidth: '80px', maxHeight: '50px' }} />
                )}
              </td>
              <td>
                <span className={`badge badge-${banner.trang_thai ? 'success' : 'danger'}`}>
                  {banner.trang_thai ? '✅ Hoạt động' : '❌ Vô hiệu'}
                </span>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-info"
                  onClick={() => handleEdit(banner)}
                >
                  ✏️ Sửa
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(banner.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {banners.length === 0 && (
        <div className="admin-empty">Không tìm thấy banner nào</div>
      )}
    </div>
  );
};

export default AdminBanners;
