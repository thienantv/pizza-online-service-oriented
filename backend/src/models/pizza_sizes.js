const db = require('../db');

async function listSizes() {
  const [rows] = await db.query('SELECT id, ten, he_so_gia FROM pizza_sizes');
  return rows;
}

async function getSizeById(id) {
  const [rows] = await db.query('SELECT id, ten, he_so_gia FROM pizza_sizes WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createSize(ten, he_so_gia) {
  const [res] = await db.query(
    'INSERT INTO pizza_sizes (ten, he_so_gia) VALUES (?, ?)',
    [ten, he_so_gia]
  );
  return res.insertId;
}

async function updateSize(id, ten, he_so_gia) {
  const [res] = await db.query(
    'UPDATE pizza_sizes SET ten = ?, he_so_gia = ? WHERE id = ?',
    [ten, he_so_gia, id]
  );
  return res.affectedRows > 0;
}

async function deleteSize(id) {
  const [res] = await db.query('DELETE FROM pizza_sizes WHERE id = ?', [id]);
  return res.affectedRows > 0;
}

module.exports = { listSizes, getSizeById, createSize, updateSize, deleteSize };
