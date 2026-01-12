import React, { useContext } from 'react';
import { ToastContext } from '../context/ToastContext';
import '../styles/Toast.css';

const Toast = () => {
  const { toasts } = useContext(ToastContext);

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default Toast;
