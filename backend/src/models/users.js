const db = require('../db');

async function createUser({ email, ten, mat_khau, vai_tro = 'customer', so_dien_thoai = null, dia_chi = null }) {
  const [res] = await db.query(
    'INSERT INTO users (email, ten, mat_khau, vai_tro, so_dien_thoai, dia_chi) VALUES (?, ?, ?, ?, ?, ?)',
    [email, ten, mat_khau, vai_tro, so_dien_thoai, dia_chi]
  );
  return res.insertId;
}

async function getUserById(id) {
  const [rows] = await db.query(
    'SELECT id, email, ten, mat_khau, vai_tro, so_dien_thoai, dia_chi, is_active, tao_luc FROM users WHERE id = ?',
    [id]
  );
  return rows[0] || null;
}

async function listUsers() {
  const [rows] = await db.query(
    'SELECT id, email, ten, vai_tro, so_dien_thoai, dia_chi, is_active, tao_luc FROM users ORDER BY id DESC'
  );
  return Array.isArray(rows) ? rows : [];
}

async function getUserByEmail(email) {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0] || null;
}

async function updateUser(id, { ten, mat_khau, vai_tro, so_dien_thoai, dia_chi }) {
  const sets = [];
  const vals = [];
  if (ten !== undefined) { sets.push('ten = ?'); vals.push(ten); }
  if (mat_khau !== undefined) { sets.push('mat_khau = ?'); vals.push(mat_khau); }
  if (vai_tro !== undefined) { sets.push('vai_tro = ?'); vals.push(vai_tro); }
  if (so_dien_thoai !== undefined) { sets.push('so_dien_thoai = ?'); vals.push(so_dien_thoai); }
  if (dia_chi !== undefined) { sets.push('dia_chi = ?'); vals.push(dia_chi); }
  if (!sets.length) return false;
  vals.push(id);
  await db.query('UPDATE users SET ' + sets.join(', ') + ' WHERE id = ?', vals);
  return true;
}

async function deactivateUser(id) {
  await db.query('UPDATE users SET is_active = 0 WHERE id = ?', [id]);
  return true;
}

module.exports = { createUser, getUserById, getUserByEmail, updateUser, deactivateUser, listUsers };
