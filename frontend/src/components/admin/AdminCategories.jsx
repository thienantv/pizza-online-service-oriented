import React, { useState, useEffect, useContext } from 'react';
import * as categoriesAPI from '../../api/categories.js';
import { ToastContext } from '../../context/ToastContext.jsx';

const AdminCategories = () => {
  const { addToast } = useContext(ToastContext);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    ten: '',
    mo_ta: ''
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoriesAPI.getAll();
      setCategories(data);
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
        await categoriesAPI.update(editingId, formData);
        addToast('Cập nhật danh mục thành công!', 'success');
      } else {
        await categoriesAPI.create(formData);
        addToast('Tạo danh mục thành công!', 'success');
      }
      resetForm();
      loadCategories();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setFormData({
      ten: category.ten,
      mo_ta: category.mo_ta || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa danh mục này?')) {
      try {
        await categoriesAPI.delete(id);
        addToast('Xóa danh mục thành công!', 'success');
        loadCategories();
      } catch (error) {
        addToast(error.message, 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({ ten: '', mo_ta: '' });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading && categories.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-categories">
      <div className="admin-header-section">
        <h2>📂 Quản Lý Danh Mục</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Hủy' : '➕ Thêm Danh Mục'}
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên Danh Mục:</label>
            <input
              type="text"
              name="ten"
              value={formData.ten}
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

          <button type="submit" className="btn btn-success">
            {editingId ? 'Cập Nhật' : 'Tạo Mới'}
          </button>
        </form>
      )}

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Mô Tả</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(category => (
            <tr key={category.id}>
              <td>#{category.id}</td>
              <td>{category.ten}</td>
              <td>{category.mo_ta || 'N/A'}</td>
              <td>
                <button
                  className="btn btn-sm btn-info"
                  onClick={() => handleEdit(category)}
                >
                  ✏️ Sửa
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(category.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {categories.length === 0 && (
        <div className="admin-empty">Không tìm thấy danh mục nào</div>
      )}
    </div>
  );
};

export default AdminCategories;
