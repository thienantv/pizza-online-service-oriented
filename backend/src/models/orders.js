const db = require('../db');

async function createOrder({
  user_id,
  tong_tien,
  trang_thai = 'pending',
  phuong_thuc_thanh_toan = null,
  dia_chi_giao = null,
  items = []
}) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // Create order
    const [resOrder] = await conn.query(
      'INSERT INTO orders (user_id, tong_tien, trang_thai, phuong_thuc_thanh_toan, dia_chi_giao) VALUES (?, ?, ?, ?, ?)',
      [user_id, tong_tien, trang_thai, phuong_thuc_thanh_toan, dia_chi_giao]
    );
    const orderId = resOrder.insertId;

    // Add items to order
    if (items.length) {
      const itemValues = items.map(it => [
        orderId,
        it.pizza_id,
        it.size_id,
        it.so_luong || 1,
        it.don_gia || 0
      ]);
      await conn.query(
        'INSERT INTO order_items (order_id, pizza_id, size_id, so_luong, don_gia) VALUES ?',
        [itemValues]
      );
    }

    await conn.commit();
    return orderId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function getOrderById(id) {
  const [rows] = await db.query(
    `SELECT o.* FROM orders o WHERE o.id = ?`,
    [id]
  );
  if (!rows[0]) return null;
  
  const [items] = await db.query(
    `SELECT oi.*, p.ten, ps.ten as size_name
     FROM order_items oi
     JOIN pizzas p ON oi.pizza_id = p.id
     JOIN pizza_sizes ps ON oi.size_id = ps.id
     WHERE oi.order_id = ?`,
    [id]
  );
  
  return { ...rows[0], items };
}

async function listOrdersForUser(user_id, { limit = 50, offset = 0 } = {}) {
  const [rows] = await db.query(
    'SELECT * FROM orders WHERE user_id = ? ORDER BY tao_luc DESC LIMIT ? OFFSET ?',
    [user_id, Number(limit), Number(offset)]
  );
  
  const ordersWithItems = await Promise.all(
    rows.map(async (order) => {
      const [items] = await db.query(
        `SELECT oi.*, p.ten, ps.ten as size_name
         FROM order_items oi
         JOIN pizzas p ON oi.pizza_id = p.id
         JOIN pizza_sizes ps ON oi.size_id = ps.id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      return { ...order, items };
    })
  );
  
  return ordersWithItems;
}

async function listAllOrders({ limit = 100, offset = 0, trang_thai = null } = {}) {
  let query = 'SELECT * FROM orders WHERE 1=1';
  const params = [];
  
  if (trang_thai && trang_thai !== 'all') {
    query += ' AND trang_thai = ?';
    params.push(trang_thai);
  }
  
  query += ' ORDER BY tao_luc DESC LIMIT ? OFFSET ?';
  params.push(Number(limit), Number(offset));
  
  const [rows] = await db.query(query, params);
  
  const ordersWithItems = await Promise.all(
    rows.map(async (order) => {
      const [items] = await db.query(
        `SELECT oi.*, p.ten, ps.ten as size_name
         FROM order_items oi
         JOIN pizzas p ON oi.pizza_id = p.id
         JOIN pizza_sizes ps ON oi.size_id = ps.id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      return { ...order, items };
    })
  );
  
  return ordersWithItems;
}

async function updateOrderStatus(id, trang_thai) {
  const [res] = await db.query(
    'UPDATE orders SET trang_thai = ? WHERE id = ?',
    [trang_thai, id]
  );
  return res.affectedRows > 0;
}

async function deleteOrder(id) {
  const [res] = await db.query('DELETE FROM orders WHERE id = ?', [id]);
  return res.affectedRows > 0;
}

module.exports = {
  createOrder,
  getOrderById,
  listOrdersForUser,
  listAllOrders,
  updateOrderStatus,
  deleteOrder
};
