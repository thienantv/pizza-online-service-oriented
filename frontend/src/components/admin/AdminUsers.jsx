import React, { useState, useEffect, useContext } from 'react';
import * as usersAPI from '../../api/users.js';
import { ToastContext } from '../../context/ToastContext.jsx';

const AdminUsers = () => {
  const { addToast } = useContext(ToastContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    ten: '',
    so_dien_thoai: '',
    dia_chi: '',
    vai_tro: 'customer'
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await usersAPI.getAll();
      setUsers(data);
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
        await usersAPI.update(editingId, formData);
        addToast('Cập nhật người dùng thành công!', 'success');
      }
      resetForm();
      loadUsers();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setFormData({
      ten: user.ten,
      so_dien_thoai: user.so_dien_thoai || '',
      dia_chi: user.dia_chi || '',
      vai_tro: user.vai_tro
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa người dùng này?')) {
      try {
        await usersAPI.delete(id);
        addToast('Xóa người dùng thành công!', 'success');
        loadUsers();
      } catch (error) {
        addToast(error.message, 'error');
      }
    }
  };

  const resetForm = () => {
    setFormData({ ten: '', so_dien_thoai: '', dia_chi: '', vai_tro: 'customer' });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredUsers = users.filter(user => {
    const matchSearch = user.email.toLowerCase().includes(search.toLowerCase()) ||
                       user.ten.toLowerCase().includes(search.toLowerCase());
    const matchFilter = !filter || user.vai_tro === filter;
    return matchSearch && matchFilter;
  });

  const getRoleBadge = (role) => {
    const roles = {
      admin: { text: '👑 Admin', color: 'danger' },
      staff: { text: '👔 Staff', color: 'warning' },
      customer: { text: '👤 Khách hàng', color: 'info' }
    };
    const r = roles[role] || { text: role, color: 'secondary' };
    return <span className={`badge badge-${r.color}`}>{r.text}</span>;
  };

  if (loading && users.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-users">
      <div className="admin-header-section">
        <h2>👥 Quản Lý Người Dùng</h2>
        <span className="user-count">Tổng: {users.length} người</span>
      </div>

      {showForm && editingId && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên:</label>
            <input
              type="text"
              name="ten"
              value={formData.ten}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Số Điện Thoại:</label>
            <input
              type="text"
              name="so_dien_thoai"
              value={formData.so_dien_thoai}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Địa Chỉ:</label>
            <textarea
              name="dia_chi"
              value={formData.dia_chi}
              onChange={handleInputChange}
              rows="2"
            />
          </div>

          <div className="form-group">
            <label>Vai Trò:</label>
            <select
              name="vai_tro"
              value={formData.vai_tro}
              onChange={handleInputChange}
            >
              <option value="customer">Khách hàng</option>
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn btn-success">Cập Nhật</button>
            <button type="button" className="btn btn-secondary" onClick={resetForm}>Hủy</button>
          </div>
        </form>
      )}

      <div className="admin-filters">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm email hoặc tên..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="filter-input"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">Tất cả vai trò</option>
          <option value="admin">👑 Admin</option>
          <option value="staff">👔 Staff</option>
          <option value="customer">👤 Khách hàng</option>
        </select>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Tên</th>
            <th>Vai Trò</th>
            <th>Số Điện Thoại</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>#{user.id}</td>
              <td>{user.email}</td>
              <td>{user.ten}</td>
              <td>{getRoleBadge(user.vai_tro)}</td>
              <td>{user.so_dien_thoai || 'N/A'}</td>
              <td>
                <button
                  className="btn btn-sm btn-info"
                  onClick={() => handleEdit(user)}
                >
                  ✏️ Sửa
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(user.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredUsers.length === 0 && (
        <div className="admin-empty">Không tìm thấy người dùng nào</div>
      )}
    </div>
  );
};

export default AdminUsers;
