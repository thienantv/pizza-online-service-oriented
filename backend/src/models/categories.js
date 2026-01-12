const db = require('../db');

async function createCategory(payload = {}) {
  const ten = payload.ten || payload.name || null;
  const mo_ta = payload.mo_ta || payload.description || null;
  const [res] = await db.query('INSERT INTO categories (ten, mo_ta) VALUES (?, ?)', [ten, mo_ta]);
  return res.insertId;
}

async function getCategoryById(id) {
  const [rows] = await db.query('SELECT id, ten, mo_ta, tao_luc FROM categories WHERE id = ?', [id]);
  return rows[0] || null;
}

async function listCategories() {
  const [rows] = await db.query('SELECT id, ten, mo_ta, tao_luc FROM categories ORDER BY ten');
  return rows;
}

async function updateCategory(id, payload = {}) {
  const sets = [];
  const vals = [];
  if (payload.ten !== undefined) { sets.push('ten = ?'); vals.push(payload.ten); }
  if (payload.mo_ta !== undefined) { sets.push('mo_ta = ?'); vals.push(payload.mo_ta); }
  if (!sets.length) return false;
  vals.push(id);
  await db.query('UPDATE categories SET ' + sets.join(', ') + ' WHERE id = ?', vals);
  return true;
}

async function deleteCategory(id) {
  await db.query('DELETE FROM categories WHERE id = ?', [id]);
  return true;
}

module.exports = { createCategory, getCategoryById, listCategories, updateCategory, deleteCategory };
