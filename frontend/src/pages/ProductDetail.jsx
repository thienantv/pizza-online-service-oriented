import React, { useEffect, useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { ToastContext } from '../context/ToastContext';
import { AuthContext } from '../context/AuthContext';
import { AuthModalContext } from '../context/AuthModalContext';
import * as pizzasAPI from '../api/pizzas';
import * as imagesAPI from '../api/pizza_images';
import * as sizesAPI from '../api/pizza_sizes';
import '../styles/ProductDetail.css';

const ProductDetail = ({ id }) => {
  const [pizza, setPizza] = useState(null);
  const [images, setImages] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const { addToCart } = useContext(CartContext);
  const { addToast } = useContext(ToastContext);
  const { user } = useContext(AuthContext);
  const { setModalMode } = useContext(AuthModalContext);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [pizzaData, imagesData, sizesData] = await Promise.all([
          pizzasAPI.getById(id),
          imagesAPI.getAll(id),
          sizesAPI.getAll()
        ]);
        setPizza(pizzaData);
        setImages(imagesData || []);
        setSizes(sizesData || []);
        if (sizesData.length > 0) {
          setSelectedSize(sizesData[0]);
        }
      } catch (error) {
        console.error('Failed to load pizza:', error);
        addToast('Lỗi tải thông tin pizza', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [id, addToast]);

  const handleAddToCart = () => {
    if (!user) {
      addToast('Vui lòng đăng nhập trước', 'info');
      setModalMode('login');
      return;
    }

    if (!selectedSize) {
      addToast('Vui lòng chọn kích cỡ', 'error');
      return;
    }

    addToCart(pizza, selectedSize, quantity);
    addToast(`Đã thêm ${quantity} ${pizza.ten} vào giỏ hàng`, 'success');
    setQuantity(1);
  };

  if (isLoading) return <div className="loading">Đang tải...</div>;
  if (!pizza) return <div className="not-found">Pizza không tìm thấy</div>;

  return (
    <div className="product-detail">
      <div className="detail-container">
        <div className="detail-images">
          {images.length > 0 ? (
            <img src={images[0].duong_dan} alt={pizza.ten} className="main-image" />
          ) : (
            <div className="no-image">Không có ảnh</div>
          )}
          <div className="image-thumbnails">
            {images.map(img => (
              <img
                key={img.id}
                src={img.duong_dan}
                alt="thumbnail"
                className="thumbnail"
              />
            ))}
          </div>
        </div>

        <div className="detail-info">
          <h1>{pizza.ten}</h1>
          <p className="category">{pizza.danh_muc_ten}</p>
          <p className="description">{pizza.mo_ta}</p>

          <div className="price-section">
            <span className="base-price">Giá cơ bản: {pizza.gia_co_ban.toLocaleString()}đ</span>
          </div>

          <div className="size-selector">
            <h3>Chọn Kích Cỡ</h3>
            <div className="sizes">
              {sizes.map(size => (
                <button
                  key={size.id}
                  className={`size-btn ${selectedSize?.id === size.id ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size.ten} (+{(size.he_so_gia * 100 - 100).toFixed(0)}%)
                </button>
              ))}
            </div>
          </div>

          {selectedSize && (
            <div className="price-info">
              <span>Giá: {(pizza.gia_co_ban * selectedSize.he_so_gia).toLocaleString()}đ</span>
            </div>
          )}

          <div className="quantity-selector">
            <label htmlFor="quantity">Số lượng:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <input
                type="number"
                id="quantity"
                value={quantity}
                onChange={e => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
              />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
            Thêm Vào Giỏ Hàng
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
