import React, { useState, useEffect, useContext } from 'react';
import * as pizza_sizesAPI from '../../api/pizza_sizes.js';
import { ToastContext } from '../../context/ToastContext.jsx';

const AdminSizes = () => {
  const { addToast } = useContext(ToastContext);
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    ten: '',
    he_so_gia: ''
  });

  useEffect(() => {
    loadSizes();
  }, []);

  const loadSizes = async () => {
    try {
      setLoading(true);
      const data = await pizza_sizesAPI.getAll();
      setSizes(data);
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await pizza_sizesAPI.update(editingId, formData);
        addToast('Cập nhật size thành công!', 'success');
      } else {
        await pizza_sizesAPI.create(formData);
        addToast('Tạo size thành công!', 'success');
      }
      resetForm();
      loadSizes();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleEdit = (size) => {
    setEditingId(size.id);
    setFormData({
      ten: size.ten,
      he_so_gia: size.he_so_gia
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa size này?')) {
      try {
        await pizza_sizesAPI.delete(id);
        addToast('Xóa size thành công!', 'success');
        loadSizes();
      } catch (error) {
        addToast(error.message, 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({ ten: '', he_so_gia: '' });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading && sizes.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-sizes">
      <div className="admin-header-section">
        <h2>📏 Quản Lý Size</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Hủy' : '➕ Thêm Size'}
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên Size (VD: S, M, L):</label>
            <input
              type="text"
              name="ten"
              value={formData.ten}
              onChange={handleInputChange}
              placeholder="S, M, L, XL..."
              required
            />
          </div>

          <div className="form-group">
            <label>Hệ Số Giá (VD: 1 cho S, 1.2 cho M, 1.5 cho L):</label>
            <input
              type="number"
              name="he_so_gia"
              value={formData.he_so_gia}
              onChange={handleInputChange}
              step="0.1"
              min="0.1"
              required
            />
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
            <th>Tên Size</th>
            <th>Hệ Số Giá</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map(size => (
            <tr key={size.id}>
              <td>#{size.id}</td>
              <td><strong>{size.ten}</strong></td>
              <td>{size.he_so_gia}x</td>
              <td>
                <button
                  className="btn btn-sm btn-info"
                  onClick={() => handleEdit(size)}
                >
                  ✏️ Sửa
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(size.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {sizes.length === 0 && (
        <div className="admin-empty">Không tìm thấy size nào</div>
      )}
    </div>
  );
};

export default AdminSizes;
