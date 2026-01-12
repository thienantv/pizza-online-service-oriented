const db = require('../db');

async function addToWishlist(user_id, pizza_id) {
  const [res] = await db.query(
    `INSERT IGNORE INTO wishlists (user_id, pizza_id) VALUES (?, ?)`,
    [user_id, pizza_id]
  );
  return res.insertId || true;
}

async function listWishlist(userId) {
  const [rows] = await db.query(
    `SELECT p.* FROM wishlists w JOIN pizzas p ON w.pizza_id = p.id WHERE w.user_id = ? ORDER BY w.tao_luc DESC`,
    [userId]
  );
  return rows;
}

async function removeFromWishlist(user_id, pizza_id) {
  await db.query('DELETE FROM wishlists WHERE user_id = ? AND pizza_id = ?', [user_id, pizza_id]);
  return true;
}

module.exports = { addToWishlist, listWishlist, removeFromWishlist };
