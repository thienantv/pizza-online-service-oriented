import React, { useEffect, useState, useContext } from 'react';
import { SearchContext } from '../context/SearchContext';
import * as pizzasAPI from '../api/pizzas';
import * as categoriesAPI from '../api/categories';
import * as pizza_sizesAPI from '../api/pizza_sizes';
import '../styles/Home.css';

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { searchQuery, filters } = useContext(SearchContext);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [pizzasData, categoriesData, sizesData] = await Promise.all([
          pizzasAPI.getAll({
            search: searchQuery,
            danh_muc_id: filters.danh_muc_id,
            min_price: filters.min_price,
            max_price: filters.max_price
          }),
          categoriesAPI.getAll(),
          pizza_sizesAPI.getAll()
        ]);
        setPizzas(Array.isArray(pizzasData) ? pizzasData : (pizzasData?.pizzas || []));
        setCategories(categoriesData || []);
        setSizes(sizesData || []);
      } catch (error) {
        console.error('Failed to load pizzas:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [searchQuery, filters]);

  const handleViewDetail = (pizzaId) => {
    window.history.pushState(null, '', `/product/${pizzaId}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  if (isLoading) return <div className="loading">Đang tải...</div>;

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>🍕 Pizza Ngon Mỗi Ngày</h1>
          <p>Giao hàng nhanh - Chất lượng đảm bảo</p>
        </div>
      </section>

      <div className="home-container">
        <aside className="sidebar">
          <div className="filter-section">
            <h3>Danh Mục</h3>
            <div className="categories-list">
              <label>
                <input type="radio" name="category" value="" defaultChecked />
                Tất cả
              </label>
              {categories.map(cat => (
                <label key={cat.id}>
                  <input type="radio" name="category" value={cat.id} />
                  {cat.ten}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Kích Cỡ</h3>
            <div className="sizes-list">
              {sizes.map(size => (
                <span key={size.id} className="size-badge">
                  {size.ten} (x{size.he_so_gia})
                </span>
              ))}
            </div>
          </div>
        </aside>

        <div className="pizzas-grid">
          <h2>Các Loại Pizza</h2>
          {pizzas.length === 0 ? (
            <p className="no-results">Không tìm thấy pizza nào</p>
          ) : (
            <div className="grid grid-2">
              {pizzas.map(pizza => (
                <div key={pizza.id} className="pizza-card">
                  {pizza.hinh_anh_chinh && (
                    <img
                      src={pizza.hinh_anh_chinh}
                      alt={pizza.ten}
                      className="pizza-image"
                    />
                  )}
                  <div className="pizza-info">
                    <h3>{pizza.ten}</h3>
                    <p className="pizza-category">{pizza.danh_muc_ten}</p>
                    <p className="pizza-desc">{pizza.mo_ta?.substring(0, 100)}...</p>
                    <div className="pizza-footer">
                      <span className="price">{pizza.gia_co_ban.toLocaleString()}đ</span>
                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => handleViewDetail(pizza.id)}
                      >
                        Chi Tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
