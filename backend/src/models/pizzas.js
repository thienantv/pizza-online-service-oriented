const db = require('../db');

async function createPizza(payload = {}) {
  const danh_muc_id = payload.danh_muc_id ?? payload.category_id ?? null;
  const ten = payload.ten ?? payload.name ?? null;
  const mo_ta = payload.mo_ta ?? payload.description ?? null;
  const gia_co_ban = payload.gia_co_ban ?? payload.price ?? 0;
  const trang_thai = payload.trang_thai ?? payload.status ?? 'available';

  const [res] = await db.query(
    `INSERT INTO pizzas (danh_muc_id, ten, mo_ta, gia_co_ban, trang_thai)
     VALUES (?, ?, ?, ?, ?)`,
    [danh_muc_id, ten, mo_ta, gia_co_ban, trang_thai]
  );
  return res.insertId;
}

async function getPizzaById(id) {
  const [rows] = await db.query(
    `SELECT id, danh_muc_id, ten, mo_ta, gia_co_ban, trang_thai, tao_luc
     FROM pizzas WHERE id = ?`,
    [id]
  );
  return rows[0] || null;
}

async function listPizzas({ limit = 50, offset = 0 } = {}) {
  const [rows] = await db.query(
    `SELECT * FROM pizzas
     ORDER BY tao_luc DESC
     LIMIT ? OFFSET ?`,
    [Number(limit), Number(offset)]
  );
  return rows;
}

async function listActivePizzas({ limit = 50, offset = 0 } = {}) {
  const [rows] = await db.query(
    `SELECT * FROM pizzas
     WHERE trang_thai = 'available'
     ORDER BY tao_luc DESC
     LIMIT ? OFFSET ?`,
    [Number(limit), Number(offset)]
  );
  return rows;
}

async function listPizzasByCategory(danh_muc_id, { limit = 50, offset = 0 } = {}) {
  const [rows] = await db.query(
    `SELECT * FROM pizzas
     WHERE danh_muc_id = ? AND trang_thai = 'available'
     ORDER BY tao_luc DESC
     LIMIT ? OFFSET ?`,
    [danh_muc_id, Number(limit), Number(offset)]
  );
  return rows;
}

async function updatePizza(id, fields = {}) {
  const sets = [];
  const vals = [];
  const mapping = {
    danh_muc_id: 'danh_muc_id',
    ten: 'ten',
    mo_ta: 'mo_ta',
    gia_co_ban: 'gia_co_ban',
    trang_thai: 'trang_thai',
    // English aliases
    category_id: 'danh_muc_id',
    name: 'ten',
    description: 'mo_ta',
    price: 'gia_co_ban',
    status: 'trang_thai'
  };

  for (const k of Object.keys(fields)) {
    if (mapping[k]) {
      sets.push(`${mapping[k]} = ?`);
      vals.push(fields[k]);
    }
  }

  if (!sets.length) return false;
  vals.push(id);
  await db.query('UPDATE pizzas SET ' + sets.join(', ') + ' WHERE id = ?', vals);
  return true;
}

async function deletePizza(id) {
  await db.query('DELETE FROM pizzas WHERE id = ?', [id]);
  return true;
}

module.exports = { createPizza, getPizzaById, listPizzas, listActivePizzas, listPizzasByCategory, updatePizza, deletePizza };
