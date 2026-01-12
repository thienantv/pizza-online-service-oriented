import React from 'react';

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Trang không tìm thấy</p>
      <button className="btn btn-primary" onClick={() => window.location.href = '/'}>
        Về Trang Chủ
      </button>
    </div>
  );
};

export default NotFound;
