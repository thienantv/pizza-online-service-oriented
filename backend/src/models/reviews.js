const db = require('../db');

async function createOrUpdateReview({ pizza_id, user_id, diem, tieu_de = null, noi_dung = null }) {
  const [res] = await db.query(
    `INSERT INTO reviews (pizza_id, user_id, diem, tieu_de, noi_dung)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE diem = VALUES(diem), tieu_de = VALUES(tieu_de), noi_dung = VALUES(noi_dung), cap_nhat_luc = CURRENT_TIMESTAMP`,
    [pizza_id, user_id, diem, tieu_de, noi_dung]
  );
  return res.insertId || true;
}

async function getReviewsByPizza(pizzaId) {
  const [rows] = await db.query(
    `SELECT r.*, u.ten as user_name FROM reviews r LEFT JOIN users u ON r.user_id = u.id WHERE r.pizza_id = ? ORDER BY r.tao_luc DESC`,
    [pizzaId]
  );
  return rows;
}

async function deleteReview(pizza_id, user_id) {
  await db.query('DELETE FROM reviews WHERE pizza_id = ? AND user_id = ?', [pizza_id, user_id]);
  return true;
}

async function getPendingReviewsForUser(userId) {
  const sql = `SELECT 
      p.id,
      p.ten,
      p.gia_co_ban as gia,
      COALESCE(
        (SELECT duong_dan FROM pizza_images WHERE pizza_id = p.id AND la_chinh = 1 LIMIT 1),
        (SELECT duong_dan FROM pizza_images WHERE pizza_id = p.id LIMIT 1),
        ''
      ) as hinhanh,
      CASE WHEN MAX(r.id) IS NOT NULL THEN 1 ELSE 0 END as da_review,
      MAX(r.diem) as rating,
      MAX(r.tieu_de) as review_title,
      MAX(r.noi_dung) as review_content,
      MAX(o.cap_nhat_luc) as cap_nhat_luc
    FROM order_items oi
    JOIN pizzas p ON oi.pizza_id = p.id
    JOIN orders o ON oi.order_id = o.id
    LEFT JOIN reviews r ON p.id = r.pizza_id AND r.user_id = ?
    WHERE o.user_id = ? AND o.trang_thai = 'completed'
    GROUP BY p.id
    ORDER BY cap_nhat_luc DESC`;
  
  const [rows] = await db.query(sql, [userId, userId]);
  return rows;
}

module.exports = { createOrUpdateReview, getReviewsByPizza, deleteReview, getPendingReviewsForUser };
