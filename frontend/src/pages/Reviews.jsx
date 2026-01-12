import React, { useState, useEffect, useContext } from 'react';
import { apiFetch } from '../services/apiClient';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';
import '../styles/Reviews.css';

export default function Reviews() {
  const { user, token } = useContext(AuthContext);
  const { addToast } = useContext(ToastContext);
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewingPizza, setReviewingPizza] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    diem: 5,
    tieu_de: '',
    noi_dung: ''
  });

  useEffect(() => {
    if (!token || !user) {
      setLoading(false);
      return;
    }

    const loadPendingReviews = async () => {
      try {
        const data = await apiFetch('/reviews/pending');
        setPizzas(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error loading pending reviews:', err);
        addToast('Lỗi tải danh sách pizza: ' + err.message, 'error');
      } finally {
        setLoading(false);
      }
    };

    loadPendingReviews();
  }, [token, user, addToast]);

  const handleStartReview = (pizza) => {
    setReviewingPizza(pizza);
    setReviewForm({
      diem: pizza.rating || 5,
      tieu_de: pizza.review_title || '',
      noi_dung: pizza.review_content || ''
    });
  };

  const handleSubmitReview = async () => {
    if (!reviewForm.tieu_de.trim() || !reviewForm.noi_dung.trim()) {
      addToast('Vui lòng nhập tiêu đề và nội dung đánh giá', 'error');
      return;
    }

    try {
      await apiFetch('/reviews', {
        method: 'POST',
        body: {
          pizza_id: reviewingPizza.id,
          user_id: user.id,
          diem: parseInt(reviewForm.diem),
          tieu_de: reviewForm.tieu_de,
          noi_dung: reviewForm.noi_dung
        }
      });

      setPizzas(pizzas.map(p => 
        p.id === reviewingPizza.id 
          ? { ...p, da_review: 1, rating: reviewForm.diem, review_title: reviewForm.tieu_de, review_content: reviewForm.noi_dung }
          : p
      ));

      setReviewingPizza(null);
      addToast('Cảm ơn bạn đã đánh giá pizza!', 'success');
    } catch (err) {
      addToast('Lỗi lưu đánh giá: ' + err.message, 'error');
    }
  };

  if (!user || !token) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <p style={{ fontSize: '18px', color: '#999' }}>Vui lòng đăng nhập để đánh giá sản phẩm</p>
      </div>
    );
  }

  if (loading) {
    return <div style={{ padding: '60px 20px', textAlign: 'center' }}>Đang tải...</div>;
  }

  if (pizzas.length === 0) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <p style={{ fontSize: '18px', color: '#999' }}>Bạn chưa có đơn hàng nào để đánh giá</p>
      </div>
    );
  }

  return (
    <div className="reviews-container">
      <h1>Đánh giá sản phẩm</h1>
      
      {reviewingPizza && (
        <div className="review-modal-overlay" onClick={() => setReviewingPizza(null)}>
          <div className="review-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Đánh giá: {reviewingPizza.ten}</h2>
            
            <div className="review-form-group">
              <label>Số sao:</label>
              <select 
                value={reviewForm.diem} 
                onChange={(e) => setReviewForm({...reviewForm, diem: e.target.value})}
              >
                {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} sao</option>)}
              </select>
            </div>

            <div className="review-form-group">
              <label>Tiêu đề:</label>
              <input 
                type="text"
                value={reviewForm.tieu_de}
                onChange={(e) => setReviewForm({...reviewForm, tieu_de: e.target.value})}
                placeholder="Tiêu đề đánh giá"
              />
            </div>

            <div className="review-form-group">
              <label>Nội dung:</label>
              <textarea
                value={reviewForm.noi_dung}
                onChange={(e) => setReviewForm({...reviewForm, noi_dung: e.target.value})}
                placeholder="Chia sẻ trải nghiệm của bạn"
                rows={5}
              />
            </div>

            <div className="review-buttons">
              <button className="btn-cancel" onClick={() => setReviewingPizza(null)}>Hủy</button>
              <button className="btn-submit" onClick={handleSubmitReview}>Gửi đánh giá</button>
            </div>
          </div>
        </div>
      )}

      <div className="reviews-list">
        {pizzas.map(pizza => (
          <div key={pizza.id} className="review-item">
            {pizza.hinhanh && <img src={pizza.hinhanh} alt={pizza.ten} className="review-img" />}
            
            <div className="review-info">
              <h3>{pizza.ten}</h3>
              <p className="price">Giá: {pizza.gia?.toLocaleString()}₫</p>
              
              {pizza.da_review ? (
                <div className="review-status reviewed">
                  <span>⭐ Đã đánh giá: {pizza.rating} sao</span>
                  {pizza.review_title && <p className="review-title">{pizza.review_title}</p>}
                </div>
              ) : (
                <button 
                  className="btn-review" 
                  onClick={() => handleStartReview(pizza)}
                >
                  Viết đánh giá
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
