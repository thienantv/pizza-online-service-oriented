import React, { useState, useEffect } from 'react';
import * as pizzasAPI from '../../api/pizzas.js';
import * as categoriesAPI from '../../api/categories.js';
import { ToastContext } from '../../context/ToastContext.jsx';
import { useContext } from 'react';

const AdminPizzas = () => {
  const { addToast } = useContext(ToastContext);
  const [pizzas, setPizzas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [formData, setFormData] = useState({
    ten: '',
    mo_ta: '',
    gia_co_ban: '',
    danh_muc_id: '',
    trang_thai: 'available'
  });

  useEffect(() => {
    loadPizzas();
    loadCategories();
  }, []);

  const loadPizzas = async () => {
    try {
      setLoading(true);
      const data = await pizzasAPI.getAll();
      setPizzas(data);
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await categoriesAPI.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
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
        await pizzasAPI.update(editingId, formData);
        addToast('Cập nhật pizza thành công!', 'success');
      } else {
        await pizzasAPI.create(formData);
        addToast('Tạo pizza thành công!', 'success');
      }
      resetForm();
      loadPizzas();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleEdit = (pizza) => {
    setEditingId(pizza.id);
    setFormData({
      ten: pizza.ten,
      mo_ta: pizza.mo_ta,
      gia_co_ban: pizza.gia_co_ban,
      danh_muc_id: pizza.danh_muc_id,
      trang_thai: pizza.trang_thai
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa pizza này?')) {
      try {
        await pizzasAPI.delete(id);
        addToast('Xóa pizza thành công!', 'success');
        loadPizzas();
      } catch (error) {
        addToast(error.message, 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      ten: '',
      mo_ta: '',
      gia_co_ban: '',
      danh_muc_id: '',
      trang_thai: 'available'
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredPizzas = pizzas.filter(p =>
    p.ten.toLowerCase().includes(search.toLowerCase())
  );

  const getCategoryName = (id) => {
    const category = categories.find(c => c.id === id);
    return category ? category.ten : 'N/A';
  };

  if (loading && pizzas.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-pizzas">
      <div className="admin-header-section">
        <h2>🍕 Quản Lý Pizza</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Hủy' : '➕ Thêm Pizza'}
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên Pizza:</label>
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

          <div className="form-row">
            <div className="form-group">
              <label>Giá Cơ Bản:</label>
              <input
                type="number"
                name="gia_co_ban"
                value={formData.gia_co_ban}
                onChange={handleInputChange}
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Danh Mục:</label>
              <select
                name="danh_muc_id"
                value={formData.danh_muc_id}
                onChange={handleInputChange}
                required
              >
                <option value="">Chọn danh mục</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.ten}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Trạng Thái:</label>
              <select
                name="trang_thai"
                value={formData.trang_thai}
                onChange={handleInputChange}
              >
                <option value="available">Có sẵn</option>
                <option value="hidden">Ẩn</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-success">
            {editingId ? 'Cập Nhật' : 'Tạo Mới'}
          </button>
        </form>
      )}

      <div className="admin-search">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm pizza..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Danh Mục</th>
            <th>Giá</th>
            <th>Trạng Thái</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {filteredPizzas.map(pizza => (
            <tr key={pizza.id}>
              <td>#{pizza.id}</td>
              <td>{pizza.ten}</td>
              <td>{getCategoryName(pizza.danh_muc_id)}</td>
              <td>{pizza.gia_co_ban.toLocaleString('vi-VN')}đ</td>
              <td>
                <span className={`badge badge-${pizza.trang_thai}`}>
                  {pizza.trang_thai === 'available' ? '✅ Có sẵn' : '❌ Ẩn'}
                </span>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-info"
                  onClick={() => handleEdit(pizza)}
                >
                  ✏️ Sửa
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(pizza.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredPizzas.length === 0 && (
        <div className="admin-empty">Không tìm thấy pizza nào</div>
      )}
    </div>
  );
};

export default AdminPizzas;
