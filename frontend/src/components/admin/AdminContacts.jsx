import React, { useState, useEffect, useContext } from 'react';
import * as contactsAPI from '../../api/contacts.js';
import { ToastContext } from '../../context/ToastContext.jsx';

const AdminContacts = () => {
  const { addToast } = useContext(ToastContext);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await contactsAPI.getAll();
      setContacts(data);
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn chắc chắn muốn xóa liên hệ này?')) {
      try {
        await contactsAPI.delete(id);
        addToast('Xóa liên hệ thành công!', 'success');
        loadContacts();
      } catch (error) {
        addToast(error.message, 'error');
      }
    }
  };

  const filteredContacts = contacts.filter(contact => {
    return contact.email.toLowerCase().includes(search.toLowerCase()) ||
           contact.ho_ten.toLowerCase().includes(search.toLowerCase());
  });

  if (loading && contacts.length === 0) {
    return <div className="admin-loading">Đang tải...</div>;
  }

  return (
    <div className="admin-contacts">
      <div className="admin-header-section">
        <h2>💬 Quản Lý Liên Hệ</h2>
        <span className="contact-count">Tổng: {contacts.length} liên hệ</span>
      </div>

      <div className="admin-search">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm email hoặc tên..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>Ngày Gửi</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {filteredContacts.map(contact => (
            <React.Fragment key={contact.id}>
              <tr>
                <td>#{contact.id}</td>
                <td>{contact.ho_ten}</td>
                <td>{contact.email}</td>
                <td>{new Date(contact.tao_luc).toLocaleDateString('vi-VN')}</td>
                <td>
                  <button
                    className="btn btn-sm btn-info"
                    onClick={() => setExpandedId(expandedId === contact.id ? null : contact.id)}
                  >
                    {expandedId === contact.id ? '▼ Ẩn' : '▶ Chi tiết'}
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(contact.id)}
                  >
                    🗑️ Xóa
                  </button>
                </td>
              </tr>

              {expandedId === contact.id && (
                <tr className="admin-detail-row">
                  <td colSpan="5">
                    <div className="contact-message">
                      <h4>📬 Nội Dung Tin Nhắn</h4>
                      <p>{contact.noi_dung}</p>
                      
                      <div className="contact-meta">
                        <span>
                          <strong>📧 Email:</strong> {contact.email}
                        </span>
                        <span>
                          <strong>👤 Tên:</strong> {contact.ho_ten}
                        </span>
                        <span>
                          <strong>📅 Ngày:</strong> {new Date(contact.tao_luc).toLocaleString('vi-VN')}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {filteredContacts.length === 0 && (
        <div className="admin-empty">Không tìm thấy liên hệ nào</div>
      )}
    </div>
  );
};

export default AdminContacts;
